// Dados do plano. Para mudar treino, horários ou textos, edite só este arquivo.
// Fonte: "Plano de treino e dieta para definir" (treino v5).
let PLANO = {
  inicio: "2026-12-28", // segunda-feira da semana 1; dá para mudar dentro do app
  aguaMeta: 3000,
  // Agenda diária. tipo: refeicao | agua | suplemento | treino | sono. agua = ml daquele momento.
  agenda: [
    {id:"acordar", h:"03:20", nome:"Acordar e pré-treino", tipo:"refeicao", agua:400, kcal:220, itens:[["whey",30],["banana",1]], come:"30 g de whey e 1 banana", dica:"Se pesar no estômago, tome só o whey e deixe a banana para depois do treino.", sup:["cafeina"]},
    {id:"treino", h:"03:50", nome:"Treino do dia", tipo:"treino", agua:500, dica:"Beba os 500 ml aos poucos durante o treino."},
    {id:"cafe", h:"06:00", nome:"Café da manhã", tipo:"refeicao", agua:300, kcal:510, itens:[["ovo",3],["aveia",50],["banana",1]], come:"3 ovos, 50 g de aveia e 1 banana", sup:["creatina"]},
    {id:"agua1", h:"09:00", nome:"Água da manhã", tipo:"agua", agua:400},
    {id:"almoco", h:"11:30", nome:"Almoço", tipo:"refeicao", agua:300, kcal:605, itens:[["arroz",120],["feijao",100],["frango",160],["legumes",200],["azeite",8]], come:"120 g de arroz, 100 g de feijão, 160 g de frango grelhado, 200 g de legumes e 1 colher de sopa rasa de azeite (8 g)", sup:["multi","omega"], dica:"Depois das 11h, nada de café ou cafeína."},
    {id:"agua2", h:"13:30", nome:"Água da tarde", tipo:"agua", agua:400},
    {id:"lanche", h:"15:30", nome:"Lanche", tipo:"refeicao", agua:300, kcal:260, itens:[["iogurte",200],["whey",30],["aveia",15]], come:"200 g de iogurte natural desnatado, 30 g de whey e 15 g de aveia"},
    {id:"agua3", h:"17:00", nome:"Última água grande", tipo:"agua", agua:400, dica:"Depois daqui, só pequenos goles, para não acordar à noite."},
    {id:"jantar", h:"18:30", nome:"Jantar", tipo:"refeicao", agua:0, kcal:595, itens:[["arroz",80],["patinho",150],["salada",200],["azeite",8],["morango",150]], come:"80 g de arroz, 150 g de patinho grelhado, 200 g de salada e legumes, 1 colher de sopa rasa de azeite (8 g) e 150 g de morango"},
    {id:"sono", h:"20:35", nome:"Preparar o sono", tipo:"sono", dica:"Apague telas e luz forte. Durma até as 21h20 para fechar 6 horas.", sup:["magnesio"]}
  ],
  suplementos: {
    creatina:{n:"Creatina", dose:"5 g", nota:"Todos os dias, em qualquer horário. É a prioridade.", on:true},
    cafeina:{n:"Cafeína", dose:"até 200 mg", nota:"Só ao acordar, e só se você tolera bem.", on:true},
    magnesio:{n:"Magnésio", dose:"200 mg", nota:"Opcional. Evidência fraca para o sono; não use com problema nos rins.", on:false},
    multi:{n:"Multivitamínico", dose:"1 dose", nota:"Opcional.", on:false},
    omega:{n:"Ômega-3", dose:"1 g de EPA + DHA", nota:"Só se você não comer peixe 2 vezes por semana.", on:false}
  },
  // Trocas que a aba Dieta oferece: alimento: [quantidade de referência, [[outro, quantidade equivalente], ...]]
  equivale: {
    arroz:[150,[["batata",250],["batata_doce",210],["macarrao",120]]],
    frango:[160,[["tilapia",220],["lombo",170],["atum",180]]],
    patinho:[150,[["salmao",150],["sardinha",150]]],
    banana:[1,[["maca",1],["mamao",200],["manga",150]]],
    whey:[30,[["frango",100],["claras",200]]]
  },
  trocas: [
    ["150 g de arroz","250 g de batata inglesa cozida, 210 g de batata-doce cozida ou 120 g de macarrão cozido"],
    ["160 g de frango","220 g de tilápia, 170 g de lombo suíno magro ou 180 g de atum em água escorrido"],
    ["150 g de patinho","150 g de outra carne magra; 1 a 2 vezes por semana, 150 g de salmão ou sardinha"],
    ["1 banana","1 maçã grande, 200 g de mamão ou 150 g de manga"],
    ["30 g de whey","100 g de frango ou 200 g de claras"]
  ],
  semanas: {
    1:{comp:"Compostos: série principal pesada, com 2 repetições sobrando.", iso:"Isolados: 1 repetição sobrando, com a técnica na última série.", est:0},
    2:{comp:"Compostos: 1 a 2 repetições sobrando.", iso:"Isolados: falha na última série, com a técnica.", est:1},
    3:{comp:"Compostos: 1 repetição sobrando, com carga maior.", iso:"Isolados: falha na última série, com carga maior.", est:2},
    4:{comp:"Compostos: 1 sobrando; tente recorde de repetições na série principal.", iso:"Isolados: falha na última série; tente recorde.", est:2},
    5:{comp:"Semana leve: metade das séries, com 3 a 4 repetições sobrando.", iso:"Sem técnicas de intensidade.", est:0, leve:true}
  },
  repete: [3,5], // depois da última semana, repete da 3 à 5
  esteiraRuim: {normal:"pernas"}, // noite curta: troca a esteira normal pela dos dias de perna
  ritmo: {min:.4, max:.9}, // kg por semana: fora disso, sugere ajuste
  textos: {
    fecho:"Durma até as 21h20.",
    meta:"A meta é perder de 0,5 a 0,8 kg por semana, com as cargas subindo.",
    base:"Pese-se todo dia ao acordar e olhe só a média da semana. As 2 primeiras semanas ainda não servem para decidir nada.",
    acima:"Você perdeu mais de 0,9 kg por semana por 2 semanas. Some 200 kcal por dia, como 150 g de arroz.",
    abaixo:"Você perdeu menos de 0,4 kg por semana por 2 semanas. Se a cintura também parou, tire 100 g de arroz por dia. Não desça de 2.000 kcal.",
    ok:"O ritmo está dentro do plano. Não mude nada.",
    ruim:"Dormi menos de 5 horas: tirar 1 série e as técnicas",
    seguranca:"Nunca vá até a falha no hack, no agachamento livre, no terra romeno ou no supino com barra sem ajudante. Pare e procure atendimento se tiver dor no peito, desmaio ou palpitação.",
    marcosTitulo:"No dia 1 e no dia 28",
    marcos:["Foto de frente, de lado e de costas, em jejum e com a mesma luz.","Cintura na altura do umbigo.","Média do peso na semana.","Cargas do supino inclinado, da barra fixa e do agachamento."]
  },
  // [minutos, km/h, inclinação %] nas semanas 1, 2 e 3-4. A semana 5 usa a 1.
  esteira: {
    normal:[[20,"5",5],[25,"5,5",6],[25,"5,5",9]],
    pernas:[[15,"5",2],[20,"5",2],[20,"5",3]],
    domingo:[[30,"5",4],[35,"5",5],[40,"5",5]]
  },
  tecnicas: {
    "Série principal + reduções":"Depois de aquecer, faça 1 série pesada. Nas outras, tire cerca de 10% da carga e faça mais repetições.",
    "Rest-pause":"Chegue perto da falha, descanse 15 a 20 s, faça mais 3 a 5 repetições e repita mais 1 vez. Só na última série.",
    "Drop set":"Ao terminar a última série, tire 20 a 25% da carga e siga até perto da falha. Faça 2 quedas.",
    "Parciais alongadas":"Na última série, quando não sair a repetição completa, faça 5 a 8 meias repetições na parte alongada."
  },
  // Cada bloco: ex = [exercício, séries, repetições, técnica]; mais de um = supersérie. d = descanso em segundos [após a pesada, demais] ou [todas].
  dias: {
    1:{nome:"Peito e tríceps", min:55, est:"normal", aquece:"9 min de aquecimento, com 2 × 15 de rotação externa bem leve.", blocos:[
      {ex:[["supino_inc",4,"1 × 6 a 8, depois 3 × 8 a 12","Série principal + reduções"]], d:[150,120]},
      {ex:[["supino_reto",4,"8 a 12","Rest-pause","Rest-pause só se fizer na máquina."]], d:[105]},
      {ex:[["cross_baixo",3,"12 a 15 por lado"]], d:[20], lado:1},
      {ex:[["crucifixo",3,"12 a 15","Parciais alongadas"]], d:[60]},
      {ex:[["tri_cabeca",3,"12 a 15","Rest-pause"]], d:[45]},
      {ex:[["tri_corda",4,"15 a 20","Drop set"]], d:[40]}]},
    2:{nome:"Costas e bíceps", min:65, est:"normal", aquece:"9 min de aquecimento.", blocos:[
      {ex:[["barra_fixa",4,"1 × 5 a 8, depois 3 × 8 a 12","Série principal + reduções"]], d:[150,120]},
      {ex:[["cavalinho",4,"8 a 12"]], d:[105]},
      {ex:[["puxada_uni",3,"12 a 15 por lado","Drop set"]], d:[20], lado:1},
      {ex:[["remada_baixa",3,"12 a 15","Parciais alongadas"]], d:[60]},
      {ex:[["pulldown",3,"12 a 15","Rest-pause"]], d:[60]},
      {ex:[["rosca_atras",4,"12 a 15","Rest-pause"]], d:[45]},
      {ex:[["scott",3,"10 a 15","Drop set"]], d:[45]}]},
    3:{nome:"Ombros e braços", min:60, est:"normal", aquece:"9 min de aquecimento.", blocos:[
      {ex:[["desenv",4,"1 × 6 a 8, depois 3 × 8 a 12","Série principal + reduções"]], d:[150,105]},
      {ex:[["lat_polia",4,"15 a 20 por lado","Rest-pause"]], d:[15], lado:1},
      {ex:[["lat_maq",3,"15 a 25","Drop set"]], d:[40]},
      {ex:[["cruc_inv",4,"15 a 20","Parciais alongadas"]], d:[40]},
      {ex:[["rosca_inc",4,"10 a 15"],["frances",4,"10 a 15"]], d:[60]},
      {ex:[["martelo",3,"12 a 15"],["tri_barra",3,"12 a 15"]], d:[50]}]},
    4:{nome:"Quadríceps e panturrilha", min:60, est:"pernas", aquece:"9 min de aquecimento.", blocos:[
      {ex:[["agacha",4,"1 × 6 a 8, depois 3 × 8 a 12","Série principal + reduções"]], d:[180,150]},
      {ex:[["leg",4,"12 a 15","Rest-pause"]], d:[120]},
      {ex:[["bulgaro",3,"10 a 12 por perna"]], d:[60]},
      {ex:[["extensora",4,"15 a 20","Drop set"],["flexora",4,"10 a 15","Parciais alongadas"]], d:[60]},
      {ex:[["pant_pe",5,"10 a 15, 2 s parado embaixo","Parciais alongadas"]], d:[30]}]},
    5:{nome:"Peito, costas e tríceps", min:50, est:"normal", aquece:"9 min de aquecimento, com 2 × 15 de rotação externa bem leve.", blocos:[
      {ex:[["supino_inc_maq",4,"8 a 12"],["remada_apoio",4,"8 a 12"]], d:[105]},
      {ex:[["cross_cima",3,"12 a 15","Rest-pause"],["puxada_neutra",4,"10 a 12"]], d:[75]},
      {ex:[["cross_baixo",3,"12 a 20","Drop set"],["abd_polia",4,"15 a 20"]], d:[50]},
      {ex:[["testa",3,"10 a 12"]], d:[60]}]},
    6:{nome:"Posterior, glúteo e ombro", min:75, est:"pernas", aquece:"9 min de aquecimento.", blocos:[
      {ex:[["romeno",4,"1 × 6 a 8, depois 3 × 8 a 12","Série principal + reduções"]], d:[180,150]},
      {ex:[["pelvica",4,"10 a 12","Rest-pause"]], d:[90]},
      {ex:[["mesa_flex",4,"12 a 15","Parciais alongadas"],["extensora",3,"15 a 20","Drop set"]], d:[50]},
      {ex:[["passada",2,"10 a 12 por perna"]], d:[60]},
      {ex:[["lombar",3,"12 a 15, sem falha"]], d:[45]},
      {ex:[["lat_halter",4,"15 a 25","Drop set"],["cruc_inv_polia",3,"15 a 20"]], d:[40]},
      {ex:[["pant_sent",5,"15 a 20","Rest-pause"],["elev_pernas",3,"12 a 20"]], d:[30]}]},
    0:{nome:"Sessão leve", min:30, est:"domingo", aquece:"Sem carga pesada: hoje os músculos grandes recuperam.", blocos:[
      {ex:[["mobilidade",1,"10 min: quadril, tornozelo, ombro e coluna"]], d:[0]},
      {ex:[["prancha",3,"30 a 60 s"]], d:[45]},
      {ex:[["deadbug",2,"10 por lado"]], d:[45]},
      {ex:[["prancha_lat",3,"30 a 45 s por lado"]], d:[45]},
      {ex:[["rot_ext",2,"20 por lado, leve"]], d:[30]}]}
  }
};

// g = grupo na biblioteca; m = músculos acesos no boneco; f = passos; e = erro comum; t = troca se faltar aparelho.
let EXERCICIOS = {
 supino_inc:{n:"Supino inclinado com halteres",g:"Peito",alvo:"Peito superior",f:["Banco inclinado, escápulas juntas e pés firmes no chão.","Desça os halteres em 3 segundos até a linha do alto do peito.","Empurre para cima sem bater os halteres nem perder as escápulas."],e:"Abrir os cotovelos a 90° e jogar a carga para o ombro."},
 supino_reto:{n:"Supino reto na máquina ou barra",g:"Peito",alvo:"Peito médio",f:["Deite com os olhos sob a barra e as escápulas juntas.","Desça até a parte média do peito, com os cotovelos a uns 45 a 60° do corpo.","Empurre mantendo o bumbum no banco."],e:"Quicar a barra no peito. Com barra e sem ajudante, nunca vá até a falha.",t:"Supino com halteres no mesmo ângulo"},
 cross_baixo:{n:"Crossover de cima para baixo",g:"Peito",alvo:"Peito inferior",f:["Polia alta, um pé à frente e tronco levemente inclinado.","Leve a mão para baixo até passar do meio do peito.","Segure 1 segundo apertando o peito e volte em 3 segundos."],e:"Dobrar o cotovelo e virar um exercício de tríceps.",t:"Flexão com as mãos no banco, com peso ou elástico nas costas",obs:"Pode fazer um braço por vez ou os dois juntos."},
 crucifixo:{n:"Crucifixo na máquina",g:"Peito",alvo:"Peito médio",f:["Ajuste o banco para as mãos ficarem na altura do peito.","Abra em 3 segundos até sentir o peito bem alongado, sem dor no ombro.","Feche como se abraçasse uma árvore."],e:"Deixar os ombros subirem ou irem para a frente.",t:"Crucifixo com halteres no banco reto"},
 supino_inc_maq:{n:"Supino inclinado na máquina",g:"Peito",alvo:"Peito superior",f:["Ajuste o banco para as pegadas ficarem na altura do alto do peito.","Volte em 3 segundos até alongar o peito.","Empurre sem travar o cotovelo com força."],e:"Tirar as costas do encosto para empurrar mais peso.",t:"Supino com halteres no mesmo ângulo"},
 cross_cima:{n:"Crossover de baixo para cima",g:"Peito",alvo:"Peito superior",f:["Polia baixa, palmas voltadas para a frente.","Suba as mãos em arco até a altura do queixo.","Aperte 1 segundo e desça em 3 segundos."],e:"Levantar com o ombro. Se ele cansar antes, baixe a carga."},
 tri_cabeca:{n:"Tríceps na polia acima da cabeça",g:"Tríceps",alvo:"Cabeça longa",f:["De costas para a polia, um pé à frente e cotovelos apontando para a frente.","Deixe as mãos irem para trás da cabeça, alongando bem.","Estenda os braços sem mexer os cotovelos."],e:"Abrir os cotovelos ou arquear a lombar."},
 tri_corda:{n:"Tríceps na corda",g:"Tríceps",alvo:"Tríceps",f:["Cotovelos colados ao corpo, tronco levemente inclinado.","Empurre para baixo e abra a corda no final.","Volte devagar até o antebraço passar da horizontal."],e:"Balançar o tronco e soltar os cotovelos para a frente."},
 tri_barra:{n:"Tríceps na polia com barra reta",g:"Tríceps",alvo:"Tríceps",f:["Pegada na largura dos ombros, cotovelos ao lado do corpo.","Empurre até estender os braços.","Volte em 2 a 3 segundos, sem subir os cotovelos."],e:"Usar o peso do corpo para empurrar a barra."},
 testa:{n:"Tríceps testa com barra W",g:"Tríceps",alvo:"Cabeça longa",f:["De barriga para cima, braços um pouco inclinados para trás da cabeça.","Dobre só os cotovelos e desça a barra para trás da testa.","Estenda sem mover os braços."],e:"Deixar os cotovelos abrirem ou o braço balançar."},
 frances:{n:"Tríceps francês",g:"Tríceps",alvo:"Cabeça longa",f:["No banco, segure 1 halter com as duas mãos acima da cabeça.","Desça atrás da cabeça em 3 segundos.","Estenda com os cotovelos apontando para cima."],e:"Arquear a lombar. Contraia o abdômen."},
 barra_fixa:{n:"Barra fixa com carga",g:"Costas",alvo:"Largura das costas",f:["Pegada um pouco mais aberta que os ombros.","Comece puxando os ombros para baixo e leve os cotovelos às costelas.","Desça em 3 segundos até quase estender os braços."],e:"Dar impulso com as pernas ou fazer meia descida."},
 cavalinho:{n:"Remada cavalinho",g:"Costas",alvo:"Espessura das costas",f:["Quadril para trás, coluna neutra e abdômen firme.","Puxe em direção à barriga, juntando as escápulas.","Desça controlando, sem arredondar as costas."],e:"Levantar o tronco a cada repetição para ajudar.",t:"Remada curvada com barra"},
 puxada_uni:{n:"Puxada unilateral na polia",g:"Costas",alvo:"Largura das costas",f:["No banco, deixe o braço esticar e o ombro subir.","Puxe o cotovelo em direção ao quadril.","Volte devagar, sentindo a lateral das costas alongar."],e:"Girar o tronco e puxar com o bíceps."},
 remada_baixa:{n:"Remada baixa com pegada aberta",g:"Costas",alvo:"Espessura das costas",f:["Peito aberto, joelhos levemente dobrados.","Puxe para a parte alta da barriga, com os cotovelos abertos.","Volte em 3 segundos, deixando as escápulas abrirem."],e:"Jogar o tronco para trás para puxar."},
 pulldown:{n:"Pulldown com braços estendidos",g:"Costas",alvo:"Largura das costas",f:["Tronco inclinado à frente, braços quase retos.","Leve a barra em arco até as coxas.","Volte devagar até sentir as costas alongarem."],e:"Dobrar os cotovelos e virar tríceps."},
 remada_apoio:{n:"Remada com apoio no peito",g:"Costas",alvo:"Espessura das costas",f:["Peito apoiado no banco durante toda a série.","Puxe os cotovelos para trás e junte as escápulas.","Desça até esticar os braços."],e:"Desgrudar o peito do apoio.",t:"Remada com halteres, de bruços no banco inclinado"},
 puxada_neutra:{n:"Puxada com pegada neutra",g:"Costas",alvo:"Largura das costas",f:["Palmas voltadas uma para a outra, coxas presas.","Puxe até o alto do peito, descendo os ombros primeiro.","Suba em 3 segundos até alongar."],e:"Deitar o tronco para trás e puxar com balanço."},
 rosca_atras:{n:"Rosca na polia, braço atrás do corpo",g:"Bíceps",alvo:"Cabeça longa",f:["De costas para a polia baixa, com o braço atrás do tronco.","Suba a mão mexendo só o cotovelo.","Desça em 3 segundos até alongar."],e:"Trazer o cotovelo para a frente."},
 scott:{n:"Rosca Scott",g:"Bíceps",alvo:"Cabeça curta",f:["Axilas no topo do apoio, braços firmes no encosto.","Suba sem tirar os braços do apoio.","Desça devagar até quase estender."],e:"Soltar o peso embaixo; é onde o bíceps mais sofre.",t:"Rosca concentrada"},
 rosca_inc:{n:"Rosca inclinada com halteres",g:"Bíceps",alvo:"Cabeça longa",f:["Banco inclinado, braços soltos atrás do tronco.","Suba girando a palma para cima.","Desça em 3 segundos até alongar."],e:"Levar os cotovelos para a frente na subida."},
 martelo:{n:"Rosca martelo",g:"Bíceps",alvo:"Braquial",f:["Em pé, palmas voltadas para o corpo.","Suba sem girar o punho.","Desça controlando, com os cotovelos parados."],e:"Balançar o tronco para subir."},
 desenv:{n:"Desenvolvimento com halteres",g:"Ombros",alvo:"Frente do ombro",f:["No banco, costas apoiadas, halteres na altura das orelhas.","Empurre para cima sem bater os halteres.","Desça em 3 segundos até a altura do queixo."],e:"Arquear a lombar para empurrar mais."},
 lat_polia:{n:"Elevação lateral unilateral na polia",g:"Ombros",alvo:"Lateral do ombro",f:["Polia baixa, com o cabo passando na frente do corpo.","Suba o braço para o lado até a altura do ombro.","Desça em 3 segundos."],e:"Encolher o ombro e usar o trapézio."},
 lat_maq:{n:"Elevação lateral na máquina",g:"Ombros",alvo:"Lateral do ombro",f:["Braços contra as almofadas, ombros baixos.","Empurre com os cotovelos até a altura do ombro.","Volte devagar, sem encostar os pesos."],e:"Subir os ombros junto com os braços.",t:"Elevação lateral com halteres, no banco"},
 lat_halter:{n:"Elevação lateral com halteres",g:"Ombros",alvo:"Lateral do ombro",f:["Braços quase retos, um pouco à frente do corpo.","Suba para os lados até a altura do ombro.","Desça em 3 segundos."],e:"Dar impulso com o quadril."},
 cruc_inv:{n:"Crucifixo inverso na máquina",g:"Ombros",alvo:"Parte de trás do ombro",f:["Peito no apoio, mãos na altura dos ombros.","Abra os braços para trás, quase retos.","Volte em 3 segundos."],e:"Juntar demais as escápulas e virar uma remada.",t:"Crucifixo inverso com halteres, tronco inclinado"},
 cruc_inv_polia:{n:"Crucifixo inverso na polia",g:"Ombros",alvo:"Parte de trás do ombro",f:["Cabos cruzados na altura dos ombros, sem puxadores se preferir.","Abra os braços até a linha do corpo.","Volte devagar, deixando os braços cruzarem."],e:"Usar carga alta e dobrar os cotovelos."},
 agacha:{n:"Agachamento no hack ou livre",g:"Pernas",alvo:"Quadríceps",f:["Pés na largura dos ombros, abdômen firme.","Desça em 3 segundos, com os joelhos na linha dos pés.","Suba empurrando o chão com o pé inteiro."],e:"Tirar o calcanhar do chão ou deixar os joelhos caírem para dentro. Nunca até a falha.",t:"Sem hack: agachamento livre ou no Smith"},
 leg:{n:"Leg press com os pés baixos",g:"Pernas",alvo:"Quadríceps",f:["Pés na parte baixa da plataforma, na largura do quadril.","Desça até onde o quadril não descola do banco.","Empurre sem travar os joelhos."],e:"Descer demais e arredondar a lombar.",t:"Agachamento no Smith com os pés um pouco à frente"},
 bulgaro:{n:"Agachamento búlgaro",g:"Pernas",alvo:"Quadríceps",f:["Pé de trás no banco, tronco reto.","Desça reto até a coxa da frente ficar perto da horizontal.","Suba com a força da perna da frente."],e:"Ficar perto demais do banco e perder o equilíbrio."},
 extensora:{n:"Cadeira extensora",g:"Pernas",alvo:"Quadríceps",f:["Joelho alinhado com o eixo da máquina.","Estenda até o fim e segure 1 segundo.","Desça em 3 segundos."],e:"Chutar o peso e tirar o quadril do banco.",t:"Agachamento sissy com apoio"},
 flexora:{n:"Cadeira flexora",g:"Pernas",alvo:"Posterior de coxa",f:["Prenda bem as coxas, com o joelho no eixo da máquina.","Puxe os calcanhares para baixo e para trás.","Volte em 3 segundos até quase estender."],e:"Deixar o peso voltar de uma vez.",t:"Flexão de joelho de bruços, com halter preso entre os pés"},
 mesa_flex:{n:"Mesa flexora",g:"Pernas",alvo:"Posterior de coxa",f:["De bruços, com o quadril colado no banco.","Leve os calcanhares em direção ao bumbum.","Desça em 3 segundos."],e:"Levantar o quadril para ajudar.",t:"Flexão de joelho de bruços, com halter preso entre os pés"},
 romeno:{n:"Terra romeno",g:"Pernas",alvo:"Posterior de coxa e glúteo",f:["Joelhos levemente dobrados e fixos.","Leve o quadril para trás, com a barra rente às pernas.","Quando o posterior alongar, volte empurrando o quadril para a frente."],e:"Arredondar as costas ou dobrar os joelhos. Nunca até a falha."},
 pelvica:{n:"Elevação pélvica",g:"Pernas",alvo:"Glúteo",f:["Ombros no banco, pés no chão, queixo para baixo.","Suba o quadril até alinhar com o tronco.","Segure 1 segundo e desça controlando."],e:"Subir arqueando a lombar em vez de contrair o glúteo.",t:"Sem a máquina: barra e ombros no banco"},
 passada:{n:"Passada com halteres",g:"Pernas",alvo:"Glúteo e quadríceps",f:["Dê um passo longo à frente.","Desça até o joelho de trás quase tocar o chão.","Empurre com o pé da frente para voltar."],e:"Passo curto, com o joelho da frente sobrecarregado."},
 pant_pe:{n:"Panturrilha em pé",g:"Pernas",alvo:"Panturrilha",f:["Ponta dos pés no degrau, joelhos retos.","Desça o calcanhar e fique 2 segundos parado embaixo.","Suba o máximo que puder."],e:"Quicar embaixo e encurtar o movimento."},
 pant_sent:{n:"Panturrilha no banco",g:"Pernas",alvo:"Sóleo",f:["Joelhos a 90°, apoio sobre as coxas.","Desça o calcanhar até alongar bem.","Suba e segure 1 segundo."],e:"Fazer rápido, com meia amplitude.",t:"No banco, com halteres sobre os joelhos"},
 lombar:{n:"Extensão lombar no banco",g:"Abdômen e lombar",alvo:"Lombar e glúteo",f:["Apoio logo abaixo do quadril, para o tronco descer livre.","Desça com a coluna firme.","Suba até alinhar o corpo e pare aí."],e:"Subir além da linha do corpo. Não leve à falha.",t:"Bom-dia com barra leve"},
 abd_polia:{n:"Abdominal na polia",g:"Abdômen e lombar",alvo:"Abdômen",f:["De joelhos, mãos ao lado da cabeça.","Enrole o tronco, levando as costelas ao quadril.","Volte devagar, sem mexer o quadril."],e:"Puxar com os braços ou sentar nos calcanhares."},
 elev_pernas:{n:"Elevação de pernas na barra",g:"Abdômen e lombar",alvo:"Abdômen",f:["Mãos na barra, corpo solto, com os ombros firmes.","Suba as pernas e enrole o quadril no final.","Desça devagar, sem balançar."],e:"Pegar impulso. Se precisar, dobre os joelhos."},
 prancha:{n:"Prancha",g:"Abdômen e lombar",alvo:"Abdômen",f:["Cotovelos embaixo dos ombros.","Contraia abdômen e glúteo, com o corpo em linha reta.","Respire normalmente até o fim do tempo."],e:"Deixar o quadril cair ou subir demais."},
 prancha_lat:{n:"Prancha lateral",g:"Abdômen e lombar",alvo:"Oblíquos",f:["De lado, cotovelo embaixo do ombro.","Suba o quadril até o corpo ficar reto.","Segure respirando e troque de lado."],e:"Girar o peito para o chão."},
 deadbug:{n:"Dead bug",g:"Abdômen e lombar",alvo:"Abdômen",f:["De barriga para cima, braços para o alto e joelhos a 90°.","Estenda um braço e a perna oposta, sem tocar o chão.","Volte e troque de lado, com a lombar colada no chão."],e:"Deixar a lombar descolar do chão."},
 rot_ext:{n:"Rotação externa com elástico",g:"Ombros",alvo:"Manguito rotador",f:["Cotovelo a 90°, colado ao corpo.","Gire a mão para fora.","Volte devagar, sempre com elástico leve."],e:"Usar carga alta. É proteção, não força."},
 mobilidade:{n:"Mobilidade",g:"Cardio e mobilidade",alvo:"Quadril, tornozelo, ombro e coluna",f:["Um joelho no chão, leve o quadril à frente e suba o braço.","Joelho à frente sobre a ponta do pé, para o tornozelo.","Gire a coluna para cada lado, sem forçar."],e:"Prender a respiração ou insistir com dor."},
 esteira:{n:"Esteira inclinada",g:"Cardio e mobilidade",alvo:"Cardio",f:["Sempre depois da musculação, nunca antes.","Caminhe sem segurar no apoio.","No ritmo certo, você ainda fala frases curtas."],e:"Segurar no painel: tira boa parte do esforço."}
};

// Alimentos das refeições. c = quanto comprar para cada grama pronta (estimativa de cozimento e casca); coz = entra no preparo da semana.
const ALIMENTOS = {
 arroz:{n:"Arroz cozido",m:"Arroz cru",g:"Mercearia",c:.4,coz:1}, feijao:{n:"Feijão cozido",m:"Feijão cru",g:"Mercearia",c:.45,coz:1},
 macarrao:{n:"Macarrão cozido",m:"Macarrão cru",g:"Mercearia",c:.45,coz:1}, batata:{n:"Batata cozida",m:"Batata",g:"Verduras, legumes e frutas",c:1.15,coz:1},
 batata_doce:{n:"Batata-doce cozida",m:"Batata-doce",g:"Verduras, legumes e frutas",c:1.15,coz:1},
 frango:{n:"Frango grelhado",m:"Peito de frango cru",g:"Carnes, ovos e peixes",c:1.4,coz:1}, patinho:{n:"Patinho grelhado",m:"Patinho cru",g:"Carnes, ovos e peixes",c:1.4,coz:1},
 tilapia:{n:"Tilápia grelhada",m:"Filé de tilápia cru",g:"Carnes, ovos e peixes",c:1.35,coz:1}, lombo:{n:"Lombo suíno magro",m:"Lombo suíno cru",g:"Carnes, ovos e peixes",c:1.4,coz:1},
 salmao:{n:"Salmão grelhado",m:"Salmão cru",g:"Carnes, ovos e peixes",c:1.3,coz:1}, sardinha:{n:"Sardinha",m:"Sardinha fresca limpa",g:"Carnes, ovos e peixes",c:1.35,coz:1},
 atum:{n:"Atum em água, escorrido",m:"Atum em água (peso escorrido)",g:"Mercearia",c:1}, ovo:{n:"Ovo",p:"Ovos",m:"Ovos",g:"Carnes, ovos e peixes",un:1},
 claras:{n:"Claras cozidas",m:"Claras",g:"Carnes, ovos e peixes",c:1.1}, whey:{n:"Whey",m:"Whey",g:"Suplementos",c:1},
 aveia:{n:"Aveia",m:"Aveia",g:"Mercearia",c:1}, pao:{n:"Pão integral",m:"Pão integral",g:"Mercearia",c:1}, castanhas:{n:"Castanhas",m:"Castanhas",g:"Mercearia",c:1},
 azeite:{n:"Azeite",m:"Azeite",g:"Mercearia",c:1}, iogurte:{n:"Iogurte natural desnatado",m:"Iogurte natural desnatado",g:"Geladeira",c:1},
 legumes:{n:"Legumes",m:"Legumes variados",g:"Verduras, legumes e frutas",c:1.2,coz:1}, salada:{n:"Salada e legumes",m:"Folhas e legumes para salada",g:"Verduras, legumes e frutas",c:1.2},
 banana:{n:"Banana",p:"Bananas",m:"Bananas",g:"Verduras, legumes e frutas",un:1}, maca:{n:"Maçã grande",p:"Maçãs grandes",m:"Maçãs grandes",g:"Verduras, legumes e frutas",un:1},
 mamao:{n:"Mamão",m:"Mamão",g:"Verduras, legumes e frutas",c:1.4}, manga:{n:"Manga",m:"Manga",g:"Verduras, legumes e frutas",c:1.5}, morango:{n:"Morango",m:"Morango",g:"Verduras, legumes e frutas",c:1.1}
};
