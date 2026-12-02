import { performance } from "node:perf_hooks";

const azure = "https://medupp-dbbwg6bqcqbya7db.southafricanorth-01.azurewebsites.net";
const methods = new Set(["get", "head", "post", "put", "patch", "delete", "options", "trace"]);
const adminRoutes = new Set(["/usuario", "/usuario/admin"]);
const routes = new Map([
  ["/avaliacoes-especialidades/hospital/{hospitalId}", "hospitalId"],
  ["/comments", null],
  ["/comments/{id}", "commentId"],
  ["/comments/{id}/photos", "commentId"],
  ["/convenio", null],
  ["/convenio/{id}", "convenioId"],
  ["/especialidades", null],
  ["/especialidades/{id}", "especialidadeId"],
  ["/hospitais", null],
  ["/hospitais/{id}", "hospitalId"],
  ["/hospitais/{id}/endereco", "hospitalWithAddressId"],
  ["/usuario", null],
  ["/usuario/{id}", "usuarioId"],
  ["/usuario/admin", null],
  ["/usuario/me/enderecos", null],
  ["/usuario/me/enderecos/{id}", "enderecoId"],
  ["/usuario/me/preferencias", null],
]);
const placeholderId = "00000000-0000-4000-8000-000000000000";
const results = [];

function record(route, test, expected, received, duration, result) {
  results.push({
    Rota: route,
    Teste: test,
    Esperado: expected,
    Recebido: received,
    ms: duration,
    Resultado: result,
  });
}

function pending(route, test, reason) {
  record(route, test, "–", "–", "–", reason);
}

async function checkGet(origin, route, path, test, expected, token) {
  const start = performance.now();
  try {
    const response = await fetch(new URL(path, origin), {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      redirect: "manual",
      signal: AbortSignal.timeout(35_000),
    });
    const duration = Math.round(performance.now() - start);
    record(route, test, expected, response.status, duration, response.status === expected ? "OK" : "FALHOU");
    return response;
  } catch (error) {
    const received = error.name === "TimeoutError" ? "Tempo esgotado" : "Erro de conexão";
    record(route, test, expected, received, Math.round(performance.now() - start), "FALHOU");
  }
}

async function main() {
  if (process.argv.includes("--help")) {
    console.log("node scripts/test-api-read.mjs");
    console.log("MEDUP_TEST_URL         URL base (padrão: Azure MedUp)");
    console.log("MEDUP_TEST_TOKEN       JWT opcional de uma conta de teste; não inclua o prefixo Bearer");
    console.log("MEDUP_TEST_ADMIN       use 1 se o JWT for de uma conta de teste administradora");
    console.log("MEDUP_TEST_FIXTURES    objeto JSON com UUIDs de registros existentes:");
    console.log("  hospitalId, hospitalWithAddressId, commentId, convenioId, especialidadeId, usuarioId, enderecoId");
    return;
  }

  const origin = new URL(process.env.MEDUP_TEST_URL ?? azure);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname);
  const token = process.env.MEDUP_TEST_TOKEN?.trim();
  if (origin.username || origin.password || !(origin.protocol === "https:" || (loopback && origin.protocol === "http:"))) {
    throw new Error("Use HTTPS ou HTTP em localhost para MEDUP_TEST_URL.");
  }
  const fixtures = JSON.parse(process.env.MEDUP_TEST_FIXTURES ?? "{}");
  if (!fixtures || Array.isArray(fixtures) || typeof fixtures !== "object") {
    throw new Error("MEDUP_TEST_FIXTURES precisa ser um objeto JSON.");
  }

  const docsRoute = "GET /v3/api-docs";
  const docs = await checkGet(origin, docsRoute, "/v3/api-docs", "Público", 200);
  let paths;
  if (docs?.ok) {
    try {
      paths = (await docs.json()).paths;
    } catch {
      // O relatório indica que o conteúdo não era uma especificação OpenAPI válida.
    }
  } else {
    await docs?.body?.cancel();
  }
  if (!paths || typeof paths !== "object" || Array.isArray(paths)) {
    if (docs?.ok) record(docsRoute, "Contrato", "OpenAPI", "Inválido", "–", "FALHOU");
    return;
  }

  for (const [path, operations] of Object.entries(paths)) {
    for (const method of Object.keys(operations)) {
      if (!methods.has(method)) continue;
      const route = `${method.toUpperCase()} ${path}`;
      if (method !== "get") {
        pending(route, "Fora da rodada de leitura", "Não executado");
      } else if (!routes.has(path)) {
        pending(route, "GET novo ou desconhecido", "Revisar antes de testar");
      }
    }
  }

  for (const [path, fixture] of routes) {
    const route = `GET ${path}`;
    if (!paths[path]?.get) {
      record(route, "Contrato", "Presente", "Ausente", "–", "FALHOU");
      continue;
    }

    const anonymousPath = path.replace(/\{[^}]+\}/g, placeholderId);
    const anonymous = await checkGet(origin, route, anonymousPath, "Sem token", 401);
    await anonymous?.body?.cancel();

    if (!token) {
      pending(route, "Com token", "Pendente: conta de teste");
      continue;
    }

    const id = fixture ? fixtures[fixture] : null;
    if (fixture && (typeof id !== "string" || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))) {
      pending(route, "Com token", `Pendente: ${fixture}`);
      continue;
    }

    const authenticatedPath = fixture ? path.replace(/\{[^}]+\}/g, encodeURIComponent(id)) : path;
    const expected = adminRoutes.has(path) && process.env.MEDUP_TEST_ADMIN !== "1" ? 403 : 200;
    const response = await checkGet(origin, route, authenticatedPath, "Com token", expected, token);
    await response?.body?.cancel();
  }
}

try {
  await main();
} catch (error) {
  console.error(error instanceof SyntaxError ? "JSON inválido na configuração da suíte." : error.message);
  process.exitCode = 1;
}

if (results.length > 0) {
  console.table(results);
  const passed = results.filter((result) => result.Resultado === "OK").length;
  const failed = results.filter((result) => result.Resultado === "FALHOU").length;
  console.log(`Resultado: ${passed} passaram, ${failed} falharam, ${results.length - passed - failed} pendentes.`);
  if (failed) process.exitCode = 1;
}
