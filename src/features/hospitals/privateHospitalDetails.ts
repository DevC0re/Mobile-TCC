import type { HospitalDetails } from "./hospitalDetailsTypes";

const redeDor = "https://www.rededorsaoluiz.com.br";

const service = (service: string, schedule: string, source: string) => ({
  service,
  schedule,
  source: source.startsWith("/") ? `${redeDor}${source}` : source,
});

const dayAndNight = (serviceName: string, source: string) =>
  service(serviceName, "24 horas", source);

export const privateHospitalDetails = {
  // Nordeste e Distrito Federal
  "07d0ed1c-5107-5389-aebf-ccd5cf8642c2": {
    hours: [dayAndNight("Emergência adulta e pediátrica", "/hospital/udi/emergencias")],
  },
  "13b10da2-c6f2-56a1-90a9-fefa113c895a": {
    hours: [dayAndNight("Emergência adulta — entrada pela Av. Portugal, 52", "/hospital/sao-marcos/emergencias")],
  },
  "1d6497c9-be9c-511a-9473-4326c691e41f": {
    hours: [
      dayAndNight("Emergência cardioneurovascular", "/hospital/coracaodobrasil/emergencias"),
      service("Centro Médico", "Seg–sex, 8h–18h. Sáb, 8h–12h.", "/hospital/coracaodobrasil/servicos/ambulatorio"),
    ],
  },
  "2147e30e-3e65-5f13-8092-d4b08dbd61c0": {
    hours: [
      dayAndNight("Emergência adulta, pediátrica e geriátrica", "/hospital/esperanca-recife/emergencias/emergencia"),
      service("Centro Médico — Rua Francisco Alves, 527", "Seg–sex, 7h–18h. Sáb, 7h–12h.", "/hospital/esperanca-recife/servicos/consultorios-especializados"),
    ],
  },
  "458734c9-d900-5315-aa56-4705bb127b4b": {
    hours: [
      dayAndNight("Emergência adulta e obstétrica", "/hospital/memorial-sao-jose/emergencias"),
      service("Cardiomax", "Seg–sex, 7h–19h. Sáb, 7h–12h.", "/hospital/memorial-sao-jose/servicos/clinicas-especializadas"),
    ],
  },
  "5061b366-7c5f-5cad-b46f-0706a6095201": {
    hours: [dayAndNight("Emergência adulta", "/star/dfstar/servicos/emergencia")],
  },
  "567926aa-d68b-545a-b050-382dc1262a9d": {
    hours: [dayAndNight("Emergência adulta, pediátrica e obstétrica", "/hospital/santa-helena/emergencias")],
  },
  "601e2251-e673-57c8-b7de-e7afb274f0d9": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/sao-carlos/emergencias"),
      service("Neurologia", "Presencial seg–sex, 7h–19h. Sobreaviso 24h.", "/hospital/sao-carlos/emergencias"),
    ],
  },
  "60997138-e52c-55b0-9b8e-7e9a0cc0394f": {
    hours: [dayAndNight("Emergência adulta", "/hospital/santa-emilia/emergencias")],
  },
  "99df473c-008b-5b2a-b753-2487a9724845": {
    hours: [
      dayAndNight("Emergência adulta, pediátrica e obstétrica", "/hospital/santa-luzia/emergencias"),
      service("Centro Médico", "Seg–sex, 7h–20h. Sáb, 8h–12h.", "/hospital/santa-luzia/servicos/centro-medico"),
    ],
  },
  "c1e99433-e68c-5871-ac92-56e9a3069325": {
    hours: [dayAndNight("Pronto-socorro", "/hospital/sao-lucas/emergencias")],
  },
  "c31c297b-9932-502c-acec-1fb055c60cb9": {
    hours: [dayAndNight("Emergência adulta e pediátrica", "/hospital/arthur-ramos/emergencias")],
  },
  "dab71d4b-3e4f-5eaa-86c1-24746adfe393": {
    hours: [
      dayAndNight("Pronto-socorro adulto e infantil", "/hospital/sao-rafael/emergencias"),
      service("Centro Médico", "Seg–sex, 6h30–17h. Sáb, 6h30–12h30.", "/hospital/sao-rafael/centro-medico/sao-rafael"),
    ],
  },
  "dc6348d3-8f9a-5092-bfcc-f234e6c1f1b3": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/esperanca-olinda/emergencias"),
      service("Ambulatórios Olinda I e Patteo — outros endereços", "Seg–sex, 7h–22h.", "/hospital/esperanca-olinda/centro-medico/esperanca-olinda-maxclinicas-patteo"),
    ],
  },
  "dc6add14-8453-53cc-9c3c-1f71194dc832": {
    hours: [dayAndNight("Pronto-socorro adulto, infantil e obstétrico", "/hospital/alianca/o-hospital/sobre/")],
  },
  "fa5baf1b-baaa-57eb-97a5-34dd11535fd7": {
    hours: [dayAndNight("Emergência adulta, infantil e ortopédica", "/hospital/nossa-senhora-das-neves/emergencias")],
  },

  // Rio de Janeiro e Paraná
  "102d4dfb-193d-5fff-8f46-8178ea25d3e9": {
    hours: [dayAndNight("Emergência geral", "/hospital/clinicasaovicente/emergencia/")],
  },
  "2c241059-5505-5bee-a817-67100bbeb462": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/quintador/emergencias"),
      service("Centro Médico — Rua Almirante Baltazar, 333", "Seg–sex, 8h–20h. Sáb, 8h–12h.", "/hospital/quintador/centro-medico/quinta-dor"),
    ],
  },
  "37e38172-4a78-5ecf-813c-bd4ee4afbee9": {
    hours: [
      dayAndNight("Emergência adulta, pediátrica, ortopédica e obstétrica", "/hospital/gloriador/o-hospital/sobre/"),
      service("Centro Médico — Rua da Glória, 122", "Seg–sex, 8h–20h. Sáb, 8h–13h.", "/hospital/gloriador/centro-medico/gloriador"),
    ],
  },
  "5070f04c-2308-573b-871a-778939e777e7": {
    hours: [
      dayAndNight("Emergência adulta, obstétrica e pediátrica", "/hospital/oestedor/o-hospital/informacoes-gerais"),
      service("Centro Médico", "Seg–qui, 8h–18h. Sex, 8h–17h. Sáb, 8h–12h.", "/hospital/oestedor/servicos/centro-medico/"),
    ],
  },
  "5dd83743-9626-5f09-bbab-3407807487c7": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/riosdor/emergencias"),
      service("Centro Médico Freguesia", "Seg–sex, 8h–19h. Sáb, 8h–13h.", "/hospital/riosdor/centro-medico/hospital-rios-dor"),
    ],
  },
  "6f36d741-17ba-5355-b02e-19eab61f48b8": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/bangu/emergencias"),
      service("Centro Médico Real D’Or — Rua do Capelão, 137", "Seg–sex, 8h–17h. Sáb, 8h–12h.", "/hospital/bangu/servicos/consultorios-medicos"),
    ],
  },
  "7aecb7c4-94e8-5c41-842c-38d209e86c36": {
    hours: [dayAndNight("Emergência adulta clínica e cardiológica", "/star/copastar/servicos/emergencia-adulto")],
  },
  "940483df-8c73-5f2a-9d62-f9061585be22": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/nortedor/emergencias"),
      service("Centro Médico 01 — Rua Soares Caldeira, 142", "Seg–sex, 7h–19h. Sáb, 7h–13h.", "/hospital/nortedor/centro-medico/norte-dor"),
    ],
  },
  "ab041144-db98-5049-b4c1-7d968326c6f3": {
    hours: [dayAndNight("Emergência clínica, cirúrgica e ortopédica", "https://hospitalbadim.com.br/o-hospital/")],
  },
  "b470450c-63b3-5510-afa8-ab604da86441": {
    hours: [dayAndNight("Emergência adulta e pediátrica", "/hospital/caxiasdor/emergencias")],
  },
  "d2f92fa3-f6bd-50c8-a30c-461206f731b2": {
    hours: [
      dayAndNight("Emergência adulta, pediátrica, obstétrica e ortopédica", "/hospital/macaedor/emergencias"),
      service("Ambulatório — unidade parceira São Luiz Macaé", "Por agendamento.", "/hospital/macaedor/emergencias"),
    ],
  },
  "da31db56-14b7-51cb-ae7f-6a64a96990d0": {
    hours: [dayAndNight("Emergência adulta e pediátrica", "/hospital/copador/emergencias")],
  },
  "e05b7ce1-8b14-5288-b9f0-457c1283d13a": {
    hours: [
      dayAndNight("Emergência adulta e pediátrica", "/hospital/santa-cruz/emergencias"),
      service("Centro Médico", "Seg–sex, 7h–19h.", "/hospital/santa-cruz/centro-medico/hospital-santa-cruz"),
    ],
    vaccines: [{
      service: "Maternidade — recém-nascidos",
      vaccines: ["Hepatite B (primeira dose)"],
      source: `${redeDor}/maternidade/unidades/santa-cruz`,
    }],
  },

  // São Paulo
  "1e12d514-12d7-57ac-912b-1187e38c6a51": {
    hours: [dayAndNight("Pronto atendimento ortopédico", "/hospital/ifor/o-hospital/sobre")],
  },
  "2dbfab36-cc1f-5446-9927-996b38dae443": {
    hours: [
      dayAndNight("Pronto-socorro adulto e infantil", "/hospital/sao-luiz-guarulhos/emergencias"),
      dayAndNight("Atendimento obstétrico", "/maternidade/unidades/sao-luiz-guarulhos"),
    ],
  },
  "43cdeee8-73e7-5fd9-a16c-14ce2ac8bd99": {
    hours: [dayAndNight("Pronto-socorro adulto e pediátrico — entradas distintas", "/hospital/villalobos/emergencias")],
  },
  "5727cbe8-3101-5e87-8144-832293d467cb": {
    hours: [dayAndNight("Pronto-socorro", "/hospital/bartira/servicos/pronto-socorro")],
  },
  "7f2eb646-ed38-5332-ba1b-35945e40c77d": {
    hours: [dayAndNight("Pronto-socorro adulto", "/hospital/sao-luiz-analia-franco/o-hospital/instalacoes/")],
    vaccines: [{
      service: "Clinivac — Rua Francisco Marengo, 1429",
      schedule: "Seg–sáb, 7h–13h. Fechado aos domingos e feriados.",
      vaccines: [
        "BCG", "Dengue", "Febre amarela", "Febre tifoide", "Influenza", "Hib",
        "Hepatite A", "Hepatites A+B", "Herpes-zóster", "Hexavalente", "HPV",
        "Meningocócica ACWY", "Meningocócica B", "Pentavalente", "Pneumocócica 13",
        "Rotavírus", "Tetrabacteriana", "Tríplice bacteriana", "Tríplice viral", "Varicela",
      ],
      source: `${redeDor}/hospital/sao-luiz-analia-franco/servicos/vacinas`,
    }],
  },
  "8c719494-7257-5169-95a0-900f2962795e": {
    hours: [dayAndNight("Emergência adulta e ortopédica", "/hospital/sao-luiz-jabaquara/o-hospital/sobre")],
  },
  "9b0fcb54-285c-5bbb-bfab-9c75b26ec8be": {
    hours: [dayAndNight("Pronto-socorro pediátrico", "/hospital/crianca/o-hospital/sobre/")],
  },
  "a54467dd-b960-54e6-9ba6-f5aa260c1284": {
    hours: [dayAndNight("Pronto-socorro adulto, pediátrico e ortopédico", "/hospital/brasil-maua/emergencias")],
  },
  "b606dfa6-30cb-59e0-bac2-44f74019b6e9": {
    hours: [dayAndNight("Pronto-socorro adulto", "/star/vilanovastar/servicos/emergencia")],
  },
  "b91e9289-1cca-5ce6-b3ca-8da0e7f09a03": {
    hours: [dayAndNight("Emergência adulta e pediátrica", "/hospital/sao-luiz-alphaville/emergencias")],
  },
  "bbd98f86-1ace-5fb0-8455-ca97b1e5643a": {
    hours: [dayAndNight("Pronto-socorro", "/hospital/vivalle/emergencias")],
  },
  "bcc5d956-70ed-5de8-8d96-8a9028968525": {
    hours: [
      service("Emergência obstétrica", "Horário não confirmado na página da unidade.", "/maternidade/unidades/maternidade-sao-luiz-star"),
    ],
    vaccines: [{
      service: "Maternidade — recém-nascidos",
      vaccines: ["BCG", "Hepatite B"],
      source: `${redeDor}/star/maternidade-sao-luiz-star/servicos/testes-do-recem-nascido`,
    }],
  },
  "c1ca8f15-a320-53dd-a82f-2e2b53f22045": {
    hours: [dayAndNight("Pronto-socorro adulto, pediátrico, cardiológico e obstétrico", "/hospital/sao-luiz-campinas/o-hospital/informacoes-do-hospital/")],
  },
  "dc44df67-a5ca-5909-bb27-963b26bc021f": {
    hours: [dayAndNight("Pronto-socorro adulto e pediátrico", "/hospital/sao-luiz-sao-bernardo/emergencias")],
  },
  "e3b6f37a-27a5-5a72-8e2f-9e508b4b17dd": {
    hours: [dayAndNight("Pronto-socorro adulto, infantil, ortopédico, cardiológico e obstétrico", "/hospital/brasil/o-hospital/sobre")],
    vaccines: [{
      service: "Clinivac — Rua Votuporanga, 54",
      schedule: "Seg–sex, 8h–17h. Sáb, 8h–12h.",
      vaccines: ["BCG", "Dengue", "Febre amarela", "Febre tifoide"],
      source: `${redeDor}/hospital/brasil/servicos/vacinas`,
    }],
  },
  "e49f0413-9ec1-5f71-9553-c8099bb5d6ef": {
    hours: [dayAndNight("Pronto-socorro adulto, infantil e ortopédico", "/hospital/sao-luiz-morumbi/o-hospital/sobre/")],
  },
  "f04c7e1e-ef13-5caa-ab20-7c0752a797cf": {
    hours: [dayAndNight("Pronto-socorro — pediatria em endereço próprio", "/hospital/ribeirao-pires/emergencias")],
  },
  "ff1516fc-909e-5bdb-b634-9f20b26c4191": {
    hours: [dayAndNight("Pronto-socorro adulto, ortopédico, cardiológico e ginecológico sem obstetrícia", "/hospital/sao-luiz-itaim/emergencias")],
    vaccines: [{
      service: "Clinivac Itaim Bibi",
      schedule: "Seg–sáb, 7h–13h. Fechado aos domingos e feriados.",
      vaccines: [
        "BCG", "Dengue", "Influenza", "Hepatite A", "Hepatites A+B", "Meningocócica ACWY",
        "Pneumocócica 13", "Rotavírus", "Tríplice bacteriana", "Varicela",
      ],
      source: `${redeDor}/hospital/sao-luiz-itaim/servicos/vacinas`,
    }],
  },
} satisfies Record<string, HospitalDetails>;
