// Plano da Marina. Este arquivo é público: só treino e dieta. Peso, idade, remédio ou outro dado de saúde nunca entram aqui.
const MARINA = {nome:"Marina", ex:{"leg": {"n": "Leg press", "g": "Pernas", "alvo": "Quadríceps e glúteo", "f": ["Pés no meio da plataforma, na largura do quadril.", "Desça até onde o quadril não descola do banco.", "Empurre sem travar os joelhos."], "e": "Descer demais e arredondar a lombar.", "t": "Agachamento no Smith com os pés um pouco à frente"}}, plano:{
 "inicio": "2027-01-04",
 "aguaMeta": 2000,
 "agenda": [
  {
   "id": "cafe",
   "h": "07:00",
   "nome": "Café da manhã",
   "tipo": "refeicao",
   "agua": 300,
   "kcal": 315,
   "come": "2 ovos, 2 fatias de pão integral (50 g) e 100 g de mamão",
   "dica": "Se pesar antes do treino, deixe metade do pão para depois.",
   "itens": [
    [
     "ovo",
     2
    ],
    [
     "pao",
     50
    ],
    [
     "mamao",
     100
    ]
   ]
  },
  {
   "id": "treino",
   "h": "08:00",
   "nome": "Treino do dia",
   "tipo": "treino",
   "agua": 400,
   "dica": "Com tontura ou sem ter comido, não treine."
  },
  {
   "id": "lanche1",
   "h": "09:30",
   "nome": "Lanche depois do treino",
   "tipo": "refeicao",
   "agua": 200,
   "kcal": 130,
   "come": "25 g de whey e 100 g de morango",
   "itens": [
    [
     "whey",
     25
    ],
    [
     "morango",
     100
    ]
   ]
  },
  {
   "id": "almoco",
   "h": "12:30",
   "nome": "Almoço",
   "tipo": "refeicao",
   "agua": 200,
   "kcal": 425,
   "come": "100 g de frango grelhado, 90 g de arroz, 80 g de feijão, 150 g de legumes e 1 colher de chá de azeite (5 g)",
   "dica": "Comece pela proteína.",
   "itens": [
    [
     "frango",
     100
    ],
    [
     "arroz",
     90
    ],
    [
     "feijao",
     80
    ],
    [
     "legumes",
     150
    ],
    [
     "azeite",
     5
    ]
   ]
  },
  {
   "id": "agua2",
   "h": "14:30",
   "nome": "Água da tarde",
   "tipo": "agua",
   "agua": 400,
   "dica": "Em goles pequenos."
  },
  {
   "id": "lanche2",
   "h": "16:00",
   "nome": "Lanche da tarde",
   "tipo": "refeicao",
   "agua": 300,
   "kcal": 240,
   "come": "170 g de iogurte natural desnatado, 20 g de aveia e 15 g de castanhas",
   "itens": [
    [
     "iogurte",
     170
    ],
    [
     "aveia",
     20
    ],
    [
     "castanhas",
     15
    ]
   ]
  },
  {
   "id": "jantar",
   "h": "19:00",
   "nome": "Jantar",
   "tipo": "refeicao",
   "agua": 200,
   "kcal": 350,
   "come": "90 g de patinho grelhado, 130 g de batata cozida, 150 g de salada e legumes e 1 colher de chá de azeite (5 g)",
   "dica": "Evite fritura e prato grande à noite.",
   "itens": [
    [
     "patinho",
     90
    ],
    [
     "batata",
     130
    ],
    [
     "salada",
     150
    ],
    [
     "azeite",
     5
    ]
   ]
  },
  {
   "id": "sono",
   "h": "22:00",
   "nome": "Preparar o sono",
   "tipo": "sono",
   "dica": "Espere pelo menos 2 horas depois do jantar para deitar."
  }
 ],
 "suplementos": {},
 "trocas": [
  [
   "100 g de frango",
   "140 g de tilápia, 110 g de atum em água escorrido ou 3 ovos"
  ],
  [
   "90 g de patinho",
   "90 g de outra carne magra, 100 g de frango ou 140 g de tilápia"
  ],
  [
   "90 g de arroz",
   "150 g de batata cozida, 130 g de batata-doce cozida ou 75 g de macarrão cozido"
  ],
  [
   "25 g de whey",
   "80 g de frango desfiado ou 170 g de claras cozidas"
  ]
 ],
 "semanas": {
  "1": {
   "comp": "Carga leve, com 4 repetições sobrando.",
   "iso": "O foco é aprender o movimento.",
   "menos": 1,
   "leve": false,
   "semTec": true,
   "est": 0
  },
  "2": {
   "comp": "Carga leve, com 4 repetições sobrando.",
   "iso": "O foco é aprender o movimento.",
   "menos": 1,
   "leve": false,
   "semTec": true,
   "est": 0
  },
  "3": {
   "comp": "3 repetições sobrando.",
   "iso": "Suba a carga só se a técnica estiver boa.",
   "menos": 1,
   "leve": false,
   "semTec": true,
   "est": 1
  },
  "4": {
   "comp": "3 repetições sobrando.",
   "iso": "Suba a carga só se a técnica estiver boa.",
   "menos": 1,
   "leve": false,
   "semTec": true,
   "est": 1
  },
  "5": {
   "comp": "2 a 3 repetições sobrando.",
   "iso": "Fez o máximo de repetições em todas as séries? Aumente a carga no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 2
  },
  "6": {
   "comp": "2 a 3 repetições sobrando.",
   "iso": "Fez o máximo de repetições em todas as séries? Aumente a carga no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 2
  },
  "7": {
   "comp": "2 a 3 repetições sobrando.",
   "iso": "Fez o máximo de repetições em todas as séries? Aumente a carga no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 2
  },
  "8": {
   "comp": "2 a 3 repetições sobrando.",
   "iso": "Fez o máximo de repetições em todas as séries? Aumente a carga no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 2
  },
  "9": {
   "comp": "Semana leve: menos séries, com 4 repetições sobrando.",
   "iso": "Mantenha a carga e capriche na técnica.",
   "menos": 0,
   "leve": true,
   "semTec": true,
   "est": 1
  },
  "10": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "11": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "12": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "13": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "14": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "15": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  },
  "16": {
   "comp": "2 repetições sobrando.",
   "iso": "Aumente a carga aos poucos, no menor passo.",
   "menos": 0,
   "leve": false,
   "semTec": true,
   "est": 3
  }
 },
 "esteira": {
  "normal": [
   [
    10,
    "4",
    0
   ],
   [
    10,
    "4,5",
    0
   ],
   [
    15,
    "5",
    1
   ],
   [
    15,
    "5",
    2
   ]
  ],
  "caminhada": [
   [
    15,
    "4",
    0
   ],
   [
    20,
    "4,5",
    0
   ],
   [
    30,
    "5",
    1
   ],
   [
    45,
    "5",
    2
   ]
  ]
 },
 "dias": {
  "0": {
   "nome": "Descanso",
   "min": 0,
   "descanso": true,
   "blocos": []
  },
  "1": {
   "nome": "Pernas e glúteo A",
   "min": 35,
   "est": "normal",
   "aquece": "5 min de caminhada leve e 1 série bem leve do primeiro exercício.",
   "blocos": [
    {
     "ex": [
      [
       "leg",
       3,
       "10 a 12",
       null,
       "Pés no meio da plataforma."
      ]
     ],
     "d": [
      90
     ]
    },
    {
     "ex": [
      [
       "pelvica",
       3,
       "10 a 12",
       null,
       "Comece só com o peso do corpo."
      ]
     ],
     "d": [
      90
     ]
    },
    {
     "ex": [
      [
       "flexora",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      60
     ]
    },
    {
     "ex": [
      [
       "pant_pe",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      45
     ]
    },
    {
     "ex": [
      [
       "prancha",
       3,
       "15 a 30 s",
       null,
       "Pode apoiar os joelhos."
      ]
     ],
     "d": [
      45
     ]
    }
   ]
  },
  "2": {
   "nome": "Costas, peito e braços A",
   "min": 40,
   "est": "normal",
   "aquece": "5 min de caminhada leve e 1 série bem leve do primeiro exercício.",
   "blocos": [
    {
     "ex": [
      [
       "remada_baixa",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "supino_inc_maq",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "puxada_neutra",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "lat_halter",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      60
     ]
    },
    {
     "ex": [
      [
       "tri_corda",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      45
     ]
    }
   ]
  },
  "3": {
   "nome": "Caminhada",
   "min": 0,
   "est": "caminhada",
   "aquece": "Comece devagar nos primeiros 5 minutos.",
   "blocos": []
  },
  "4": {
   "nome": "Pernas e glúteo B",
   "min": 35,
   "est": "normal",
   "aquece": "5 min de caminhada leve e 1 série bem leve do primeiro exercício.",
   "blocos": [
    {
     "ex": [
      [
       "pelvica",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      90
     ]
    },
    {
     "ex": [
      [
       "leg",
       3,
       "12 a 15",
       null,
       "Pés no meio da plataforma."
      ]
     ],
     "d": [
      90
     ]
    },
    {
     "ex": [
      [
       "mesa_flex",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      60
     ]
    },
    {
     "ex": [
      [
       "extensora",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      60
     ]
    },
    {
     "ex": [
      [
       "deadbug",
       3,
       "6 a 10 por lado",
       null
      ]
     ],
     "d": [
      45
     ]
    }
   ]
  },
  "5": {
   "nome": "Costas, ombros e braços B",
   "min": 40,
   "est": "normal",
   "aquece": "5 min de caminhada leve e 1 série bem leve do primeiro exercício.",
   "blocos": [
    {
     "ex": [
      [
       "puxada_neutra",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "desenv",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "remada_apoio",
       3,
       "10 a 12",
       null
      ]
     ],
     "d": [
      75
     ]
    },
    {
     "ex": [
      [
       "crucifixo",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      60
     ]
    },
    {
     "ex": [
      [
       "martelo",
       3,
       "12 a 15",
       null
      ]
     ],
     "d": [
      45
     ]
    }
   ]
  },
  "6": {
   "nome": "Caminhada",
   "min": 0,
   "est": "caminhada",
   "aquece": "Comece devagar nos primeiros 5 minutos.",
   "blocos": []
  }
 },
 "textos": {
  "fecho": "Dia completo. Constância vale mais que pressa.",
  "meta": "Perder de 0,4 a 0,8 kg por semana, mantendo a força.",
  "base": "Pese 1 vez por semana, no mesmo dia e em jejum. As 2 primeiras semanas podem cair mais, por causa da água.",
  "acima": "Está perdendo rápido demais. Coma mais, com a proteína primeiro, e avise o médico se isso durar 2 semanas.",
  "abaixo": "Está perdendo devagar. Se durar 3 semanas, confira porções e caminhadas antes de cortar comida. Não fique abaixo de 1.200 kcal por dia.",
  "ok": "Ritmo bom. Mantenha.",
  "seguranca": "Com tontura ou sem ter comido, não treine. Procure atendimento no mesmo dia se tiver dor forte que não passa, vômito que não deixa segurar líquido, desmaio ou dor no peito. Inchaço no rosto ou falta de ar: ligue 192. Siga sempre a orientação do seu médico.",
  "ruim": "Dia difícil: tirar 1 série e usar carga leve",
  "marcos": [
   "Semana 4: 4 treinos por semana sem faltar",
   "Semana 8: cargas maiores que na semana 5",
   "Semana 12: 2 caminhadas de 45 min por semana",
   "Semana 16: rever o plano com as medidas e as cargas"
  ],
  "marcosTitulo": "Metas do caminho"
 },
 "ritmo": {
  "min": 0.3,
  "max": 1
 },
 "repete": [
  9,
  16
 ],
 "esteiraRuim": {},
 "equivale": {
  "frango": [
   100,
   [
    [
     "tilapia",
     140
    ],
    [
     "atum",
     110
    ],
    [
     "ovo",
     3
    ]
   ]
  ],
  "patinho": [
   90,
   [
    [
     "frango",
     100
    ],
    [
     "tilapia",
     140
    ]
   ]
  ],
  "arroz": [
   90,
   [
    [
     "batata",
     150
    ],
    [
     "batata_doce",
     130
    ],
    [
     "macarrao",
     75
    ]
   ]
  ],
  "batata": [
   150,
   [
    [
     "arroz",
     90
    ],
    [
     "batata_doce",
     130
    ],
    [
     "macarrao",
     75
    ]
   ]
  ],
  "whey": [
   25,
   [
    [
     "frango",
     80
    ],
    [
     "claras",
     170
    ]
   ]
  ]
 }
}};
