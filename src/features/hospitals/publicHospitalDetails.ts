import type { HospitalDetails } from "./hospitalDetailsTypes";

const climerioServiceGuide =
  "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/mco-ufba/acesso-a-informacao/acoes-e-programas/carta-de-servicos-ao-usuario-mco-ufba-2023.pdf#page=55";
const santaMariaOutpatientServices =
  "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sul/husm-ufsm/area-do-paciente/especialidades-medicas/";

export const publicHospitalDetails = {
  // Hospital das Clínicas da UFPE, Recife.
  "07e68b8e-06b8-55a0-be56-47d0a39eb96f": {
    hours: [
      {
        service: "Ambulatórios e oncologia",
        schedule: "Seg–sex: ambulatórios 7h–17h e oncologia 7h–19h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/hc-ufpe/acesso-a-informacao/acoes-e-programas/CartadeServiosaoUsurioVersofinalAtualizadaemjunho2025.pdf#page=16",
      },
    ],
  },
  // Maternidade Climério de Oliveira, Salvador.
  "1c8ddb72-ca2f-525a-849c-49394dde2d27": {
    hours: [
      {
        service: "Urgência obstétrica e neonatal e internação",
        schedule: "24h",
        source: "https://telessaude.saude.ba.gov.br/tele-materna-infantil/",
      },
      {
        service: "Ambulatório",
        schedule: "Seg–sex, 7h–19h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/mco-ufba/acesso-a-informacao/institucional/horario-de-atendimento-e-endereco",
      },
    ],
    vaccines: [
      {
        service: "Vacinação para o público acompanhado",
        vaccines: ["BCG (seg, qua e sex)", "dT", "dTpa", "Hepatite B", "Influenza", "Tríplice viral", "Varicela"],
        source: climerioServiceGuide,
      },
      {
        service: "Vacinação para pacientes internados",
        vaccines: ["DTPa", "Hib", "Pentavalente", "Pneumocócica 10", "Poliomielite inativada", "Meningocócica C"],
        source: climerioServiceGuide,
      },
    ],
  },
  // Hospital Universitário Ana Bezerra, Santa Cruz.
  "266c74e8-0073-5470-afba-7a24259173d4": {
    hours: [
      {
        service: "Funcionamento da unidade",
        schedule: "24h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/huab-ufrn/acesso-a-informacao/institucional/endereco-e-horario-de-atendimento",
      },
    ],
    vaccines: [
      {
        service: "Vacinação neonatal",
        vaccines: ["BCG", "Hepatite B"],
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/huab-ufrn/documentos-institucionais/arquivos-documentos-institucionais-geral/pop-utin-022-aspectos-tecnicos-e-administrativos-da-atividade-de-vacinacao.pdf#page=2",
      },
    ],
  },
  // Hospital Universitário Professor Edgard Santos, Salvador.
  "297cecc2-8f24-5465-98c1-16ed3e2a0416": {
    hours: [
      {
        service: "Ambulatório e consultas",
        schedule: "Seg–sex: ambulatório 7h–19h e consultas 7h–12h e 13h–18h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/hupes-ufba/saude/marcacao-de-consultas",
      },
    ],
    vaccines: [
      {
        service: "CRIE vinculado ao complexo: vacinas especiais conforme indicação",
        source: "https://www.gov.br/saude/pt-br/vacinacao/grupos-especiais/publicacoes/relacao-nacional-dos-crie#page=3",
      },
    ],
  },
  // Hospital Universitário da UFJF – Dom Bosco, Juiz de Fora.
  "4bdefd2a-d33c-5a42-ba02-02a2483d1ad3": {
    hours: [
      {
        service: "Ambulatório",
        schedule: "Seg–sex, 7h–19h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hu-ufjf/acesso-a-informacao/participacao-social/ouvidoria/publicacoes/carta_servios_HUUFJF.pdf#page=17",
      },
    ],
    vaccines: [
      {
        service: "CRIE: vacinas especiais conforme indicação",
        schedule: "Distribuição de senhas seg–sex, às 7h e às 12h",
        source: "https://www.gov.br/pt-br/servicos/obter-vacina",
      },
    ],
  },
  // Hospital Universitário de Santa Maria.
  "533a687c-e2f2-569b-bc49-a3c2350e82c6": {
    hours: [
      {
        service: "Internação",
        schedule: "24h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sul/husm-ufsm/area-do-paciente/internacao",
      },
      {
        service: "Pronto-socorro",
        schedule: "Acesso regulado",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sul/husm-ufsm/acesso-a-informacao/perguntas-frequentes",
      },
      {
        service: "Ambulatório adulto da Ala A",
        schedule: "Seg–sex, 7h–19h",
        source: santaMariaOutpatientServices,
      },
    ],
    vaccines: [
      {
        service: "Ambulatório de vacinas",
        source: santaMariaOutpatientServices,
      },
    ],
  },
  // Maternidade Escola Januário Cicco, Natal.
  "5651f71f-6271-586b-bbc0-e1421d310fc3": {
    hours: [
      {
        service: "Funcionamento da unidade",
        schedule: "Contínuo, conforme o CNES",
        source: "https://cnes2.datasus.gov.br/Mod_Conjunto.asp?VCo_Unidade=2408102409208",
      },
      {
        service: "Ambulatório de ginecologia",
        schedule: "Seg–sex, 7h–17h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/mejc-ufrn/acesso-a-informacao/perguntas-frequentes",
      },
    ],
  },
  // Hospital Universitário de Brasília.
  "6f56f14d-8db9-52d5-8075-639c6507dadc": {
    hours: [
      {
        service: "Ambulatório",
        schedule: "Seg–sex, 7h–19h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hub-unb/saude/consultas-e-exames",
      },
    ],
    vaccines: [
      {
        service: "Sala de vacinação: vacinas do calendário do SUS",
        schedule: "Seg–sex, 8h–12h e 13h30–17h",
        vaccines: ["BCG", "Poliomielite inativada", "Tríplice viral", "COVID-19", "Febre amarela", "Tétano", "Hepatite B"],
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hub-unb/comunicacao/noticias/2026/sala-de-vacinacao-do-hub-oferece-a-populacao-todas-as-vacinas-contidas-no-calendario-do-sus",
      },
    ],
  },
  // Hospital Universitário Cassiano Antônio Moraes, Vitória.
  "8bbf5fc5-5c05-5107-bb8e-bad70f136eb6": {
    hours: [
      {
        service: "Consultas ambulatoriais",
        schedule: "Horários por ambulatório. Atendimento telefônico seg–sex, 13h–16h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hucam-ufes/consultas-ambulatoriais-1/consultas-ambulatoriais",
      },
    ],
  },
  // Hospital de Clínicas da UFU, Uberlândia.
  "94b92fd9-0107-503e-a6ba-094224df483c": {
    hours: [
      {
        service: "Pronto-socorro e administração",
        schedule: "Pronto-socorro 24h. Serviços administrativos, 8h–17h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hc-ufu/acesso-a-informacao/institucional/endereco-e-horario-de-atendimento",
      },
    ],
  },
  // Hospital de Doenças Tropicais da UFNT, Araguaína.
  "c921915e-bf4f-5c81-a3c1-16c37538a64e": {
    hours: [
      {
        service: "Emergência, internação e ambulatório",
        schedule: "Emergência e internação 24h. Ambulatório seg–sex, 7h–11h e 13h–17h, sáb 7h–11h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-norte/hdt-ufnt/acesso-a-informacao/institucional/endereco-e-horario-de-atendimento",
      },
    ],
  },
  // Hospital Universitário Antônio Pedro, Niterói.
  "e792814c-2473-5c2f-b7a4-0eff840a668f": {
    hours: [
      {
        service: "Ambulatório e urgência e emergência",
        schedule: "Ambulatório 8h–17h, dias não especificados. Urgência e emergência com acesso regulado",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/huap-uff/acesso-a-informacao/perguntas-frequentes",
      },
    ],
  },
  // Hospital Universitário Júlio Maria Bandeira de Mello, Cajazeiras.
  "ee62f11b-3166-5427-8f94-d7b0d960a3ef": {
    hours: [
      {
        service: "Recepção ambulatorial e internação cirúrgica",
        schedule: "Recepção seg–sex, 7h–22h, sáb 7h–19h. Internação cirúrgica 24h",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/hujb-ufcg/acesso-a-informacao/gestao-documental/superintendencia/CARTA_DE_SERVICOS_2025___Sem_marca_d_agua__6_.pdf#page=30",
      },
    ],
  },
  // Hospital Universitário da UFS, Aracaju.
  "f34fd827-1ca7-5888-8dae-8fcf437701a8": {
    hours: [
      {
        service: "Ambulatório",
        schedule: "Seg–sex, 7h–18h. Sem atendimento de urgência e emergência",
        source: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/hu-ufs/acesso-a-informacao/institucional/endereco-e-horario-de-atendimento",
      },
    ],
  },
} satisfies Record<string, HospitalDetails>;
