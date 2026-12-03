// Registros ativos do CNES verificados por CNPJ no catálogo público do Ministério da Saúde.
// https://apidadosabertos.saude.gov.br/ (/cnes/estabelecimentos)
// Natureza jurídica (IBGE): 1104 e 2011 são públicas, 2046, 2054 e 2062 são privadas.
export const hospitalOwnershipByCnpj: Readonly<Record<string, "publico" | "privado" | undefined>> = {
  "02284062001170": "privado", // CNES 2309149 — UDI Hospital
  "15126437001620": "publico", // CNES 0000396 — Hospital das Clínicas da UFPE
  "31635857000101": "privado", // CNES 2297833 — Clínica São Vicente
  "02284062000440": "privado", // CNES 3374599 — Hospital São Marcos
  "15126437002863": "publico", // CNES 0004731 — Maternidade Climério de Oliveira
  "06047087004207": "privado", // CNES 5027438 — Hospital do Coração do Brasil
  "06047087007222": "privado", // CNES 2080591 — Hospital IFOR
  "02284062000106": "privado", // CNES 2355906 — Hospital Esperança Recife
  "15126437000810": "publico", // CNES 4014111 — Hospital Universitário Ana Bezerra
  "15180714000287": "publico", // CNES 0003816 — Hospital Universitário Professor Edgard Santos
  "06047087001020": "privado", // CNES 3034984 — Hospital Quinta D'Or
  "40177506000195": "privado", // CNES 4813308 — Hospital São Luiz Guarulhos
  "53781619000147": "privado", // CNES 8080798 — Hospital Glória D'Or
  "06047087007737": "privado", // CNES 5590450 — Hospital Villa Lobos
  "06047087009276": "privado", // CNES 2517140 — Hospital Memorial São José
  "21195755000169": "publico", // CNES 2218798 — Hospital Universitário UFJF Dom Bosco (CNPJ da entidade)
  "31635857000616": "privado", // CNES 9727353 — Hospital DF Star
  "06047087003316": "privado", // CNES 7659415 — Hospital Oeste D'Or
  "95591764001420": "publico", // CNES 2244306 — Hospital Universitário de Santa Maria
  "15126437001387": "publico", // CNES 2409208 — Maternidade Escola Januário Cicco
  "06047087004550": "privado", // CNES 3019608 — Hospital Santa Helena
  "06047087007907": "privado", // CNES 2084090 — Hospital Bartira
  "29259736000403": "privado", // CNES 6176666 — Hospital Rios D'Or
  "11794674000121": "privado", // CNES 3189546 — Hospital São Carlos
  "02284062001927": "privado", // CNES 3381412 — Hospital Santa Emília
  "06047087003235": "privado", // CNES 7605935 — Hospital Bangu
  "15126437000305": "publico", // CNES 0010510 — Hospital Universitário de Brasília
  "06047087002697": "privado", // CNES 9065946 — Hospital Copa Star
  "06047087000139": "privado", // CNES 5907594 — Hospital São Luiz Anália Franco
  "15126437000658": "publico", // CNES 4044916 — Hospital Universitário Cassiano Antônio Moraes
  "06047087003820": "privado", // CNES 2089599 — Hospital São Luiz Jabaquara
  "09578217000158": "privado", // CNES 6681573 — Hospital Norte D'Or
  "15126437003835": "publico", // CNES 2146355 — Hospital de Clínicas da UFU
  "06047087004126": "privado", // CNES 3005402 — Hospital Santa Luzia
  "06047087005017": "privado", // CNES 2080168 — Hospital da Criança
  "31635857002155": "privado", // CNES 2690764 — Hospital Brasil Mauá
  "27901222000131": "privado", // CNES 3048721 — Hospital Badim
  "06047087001372": "privado", // CNES 7244339 — Hospital Caxias D'Or
  "28290788000137": "privado", // CNES 9735372 — Hospital Vila Nova Star
  "40177506000357": "privado", // CNES 4873351 — Hospital São Luiz Alphaville
  "06047087003073": "privado", // CNES 6988938 — Hospital viValle
  "40177506000942": "privado", // CNES 0993956 — Maternidade Star
  "40177506000608": "privado", // CNES 4135059 — Hospital São Luiz Campinas
  "13131370000100": "privado", // CNES 0002585 — Hospital São Lucas Sergipe
  "02284062002222": "privado", // CNES 2006472 — Hospital Memorial Arthur Ramos
  "15126437002782": "publico", // CNES 3654826 — Hospital de Doenças Tropicais da UFNT
  "40177506000276": "privado", // CNES 4906349 — Hospital Macaé D'Or
  "06047087000996": "privado", // CNES 3005992 — Hospital Copa D'Or
  "27372066000169": "privado", // CNES 0003808 — Hospital São Rafael
  "06047087000805": "privado", // CNES 3024660 — Hospital São Luiz São Bernardo
  "06047087001291": "privado", // CNES 2344807 — Hospital Esperança Olinda
  "02284062001765": "privado", // CNES 2389746 — Hospital Aliança
  "76555069000143": "privado", // CNES 3000869 — Hospital Santa Cruz
  "06047087000724": "privado", // CNES 2789590 — Hospital e Maternidade Brasil
  "06047087000309": "privado", // CNES 3824802 — Hospital São Luiz Morumbi
  "15126437003673": "publico", // CNES 0012505 — Hospital Universitário Antônio Pedro
  "15126437003320": "publico", // CNES 2504502 — Hospital Universitário Júlio Maria Bandeira de Mello
  "06047087009780": "privado", // CNES 3580822 — Hospital e Maternidade Ribeirão Pires
  "15126437001034": "publico", // CNES 0002534 — Hospital Universitário da UFS
  "01817749000199": "privado", // CNES 7870930 — Hospital Nossa Senhora das Neves
  "06047087000210": "privado", // CNES 2688611 — Hospital São Luiz Itaim
};
