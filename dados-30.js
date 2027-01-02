// Registros da Master Liga - Temporada 2030 (registros_master-liga-30.md)
// Equipes treinadas nesta temporada: Barcelona, Seleção Brasileira e North Esporte Clube.
const EQUIPES_TEMPORADA = [
  { rotulo: "Barcelona", identificador: "Barcelona" },
  { rotulo: "Seleção Brasileira", identificador: "Brasil" },
  { rotulo: "North Esporte Clube", identificador: "North" }
];

// Página inicial desta temporada: sempre abre no North, Brasileirão Série D
const PADRAO_TEMPORADA = { equipe: "North Esporte Clube", competicao: "Brasileirão Série D" };

const REGISTROS_MD = `
# Registros - Master Liga 30

#SuperCopa da Espanha#

Victory - Barcelona 2 x 0 Real Madrid
"Com bela atuação de Lamine e Bellingham como meia atacante, Barça domina o jogo de ida e sai na frente na competição pela SuperCopa!"

Draw - Real Madrid 4 x 4 Barcelona
"Em noite de gols no Bernabéu, jogo de volta termina em empate e vitória pro Barça no agregado, campeão da SuperCopa!" 🏆

#Campeonato Mineiro#

Victory - North 3 x 2 Uberlândia
"“Esse grupo tem caráter. Sofreu quando precisou e soube matar o jogo”: Breno Oliveira divide o mérito da vitória com o elenco e reparte os elogios a Josiel com o grupo."
Influências: Elenco: moral +5 | Josiel: moral +1 | Diretoria: confiança +1 | Torcida: +1

Victory - North 1 x 0 Cruzeiro
"Breno Oliveira exalta Ribamar após vitória sobre o Cruzeiro, divide o mérito com o elenco e garante que o grupo está unido!"
Influências: Elenco: moral +5 | Ribamar: moral +6 · forma sobe | Torcida: +1

Defeat - América Mineiro 3 x 1 North
"Breno Oliveira pondera após a derrota para o América Mineiro: “Ninguém aqui está feliz. Vamos ter calma para não errar de novo”."
Influências: Elenco: moral +3

Defeat - Itabirito 1 x 0 North
"“Derrota dói, mas não é o fim. A gente levanta já no próximo jogo”: Breno Oliveira pede calma depois da derrota para o Itabirito."
Influências: Elenco: moral +3

Draw - North 1 x 1 Democrata-SI
"Breno Oliveira pondera após o empate com o Democrata-SI: “Foi um jogo de dois tempos diferentes. O resultado acabou sendo justo”."
Influências: Elenco: moral +2

Draw - North 1 x 1 URT
"Breno Oliveira diz que continua acreditando no time após empate com URT. Na entrevista coletiva, disse que continua acreditando no time e ponderou sobre o empate."
Influências: Elenco: moral +3 | Torcida: -1

Draw - North 0 x 0 Villa Nova
"Depois do empate com Villa Nova, Breno Oliveira pondera sobre o empate. Na sala de imprensa, ponderou sobre o resultado, disse respeitar Villa Nova e falou em clima de trabalho."
Influências: Diretoria: confiança +1

Defeat - Villa Nova 2 x 1 North
"Breno Oliveira diz após derrota para Villa Nova: “Futebol tem dessas. O importante é a reação”. Depois do jogo, pediu calma depois da derrota e falou em clima de trabalho."
Influências: Elenco: moral +1

##Taça Inconfidência##

Victory - Itabirito 1 x 2 North
"Depois da vitória sobre Itabirito, Breno Oliveira avisa: “Pode anotar: vamos vencer”. Na sala de imprensa, garantiu a vitória sobre Itabirito, dividiu o mérito da vitória com o elenco e disse respeitar a cobrança da diretoria."
Influências: Elenco: moral +4 | Diretoria: confiança +2 | Torcida: +3 | Promessa: vencer Itabirito · dia 21/02

Victory - North 2 x 1 Itabirito
"Breno Oliveira lembra que tinha garantido a vitória após vitória sobre Itabirito. Na sala de imprensa, lembrou que tinha garantido a vitória, dividiu o mérito da vitória com o elenco e dividiu os elogios a Gabriel Barcelos Rossetto com o grupo."
Influências: Elenco: moral +6 | Gabriel Barcelos Rossetto: moral +1 | Torcida: +3

Victory - North 3 x 1 Atlético Mineiro
"“Fico feliz pelos jogadores. Eles se entregaram demais hoje”: Breno Oliveira divide o mérito da vitória com o elenco. Na entrevista coletiva, dividiu o mérito da vitória com o elenco e os elogios a Gabriel Barcelos Rossetto com o grupo."
Influências: Elenco: moral +5 | Gabriel Barcelos Rossetto: moral +1 | Diretoria: confiança +1 | Torcida: +1

Victory - Atlético Mineiro 0 x 2 North
"Depois da vitória sobre o Atlético Mineiro, Breno Oliveira lembra que tinha garantido a vitória. Na sala de imprensa, lembrou que tinha garantido a vitória, exaltou Ribamar e dividiu o mérito da vitória com o elenco."
Influências: Elenco: moral +4 | Ribamar: moral +6 · forma sobe | Diretoria: confiança +1 | Torcida: +3

#Brasileirão Série D#

Draw - North 1 x 1 Brasiliense
"Breno Oliveira pondera sobre o empate: “Foi um jogo de dois tempos diferentes. O resultado acabou sendo justo”. Na sala de imprensa, ponderou sobre o empate."
Influências: Elenco: moral +2

Victory - Betim 0 x 3 North
"“Eu garanto. O torcedor pode vir que esse jogo é nosso”: Breno Oliveira garante a vitória sobre Tombense. Depois do jogo, garantiu a vitória sobre Tombense, exaltou Gabriel Barcelos Rossetto e dividiu o mérito da vitória com o elenco."
Influências: Elenco: moral +4 | Gabriel Barcelos Rossetto: moral +6 · forma sobe | Torcida: +3 | Promessa: vencer Tombense · dia 19/04

Victory - North 1 x 0 Tombense
"Breno Oliveira lembra que tinha garantido a vitória: “Eu disse que a gente ia ganhar. Conheço o grupo que eu tenho”. Depois do jogo, lembrou que tinha garantido a vitória, dividiu o mérito da vitória com o elenco e dividiu os elogios a Gabriel Barcelos Rossetto com o grupo."
Influências: Elenco: moral +6 | Gabriel Barcelos Rossetto: moral +1 | Torcida: +3

Victory - URT 0 x 4 North
"Breno Oliveira divide o mérito da vitória com o elenco após vitória sobre URT. Depois do jogo, dividiu o mérito da vitória com o elenco, dividiu os elogios a Romarinho com o grupo e pregou cautela com a sequência de vitórias."
Influências: Elenco: moral +5 | Romarinho: moral +1 | Diretoria: confiança +1 | Torcida: +1

Victory - Sobradinho 0 x 2 North
"Depois do 2 a 0, Breno Oliveira lembra que tinha garantido a vitória. Na entrevista coletiva, lembrou que tinha garantido a vitória, dividiu o mérito da vitória com o elenco e dividiu os elogios a Gabriel Barcelos Rossetto com o grupo."
Influências: Elenco: moral +6 | Gabriel Barcelos Rossetto: moral +1 | Diretoria: confiança +1 | Torcida: +3

Victory - Brasiliense 0 x 3 North
"Depois do 3 a 0, Breno Oliveira exalta Ribamar. Na sala de imprensa, exaltou Ribamar, dividiu o mérito da vitória com o elenco e pregou cautela com a sequência de vitórias."
Influências: Elenco: moral +3 | Ribamar: moral +6 · forma sobe | Diretoria: confiança +1 | Torcida: +1

Victory - North 3 x 0 Betim
"Depois da vitória sobre Betim, Breno Oliveira afirma: “Foi uma atuação de gala. O torcedor pode se orgulhar desse time”. Na entrevista coletiva, dividiu o mérito da vitória com o elenco, dividiu os elogios a Malcom com o grupo e pregou cautela com a sequência de vitórias."
Influências: Elenco: moral +5 | Malcom: moral +1 | Diretoria: confiança +1 | Torcida: +1

Victory - Tombense 0 x 2 North
"Depois do 2 a 0, Breno Oliveira divide o mérito da vitória com o elenco. Depois do jogo, dividiu o mérito da vitória com o elenco, dividiu os elogios a Chay com o grupo e pregou cautela com a sequência de vitórias."
Influências: Elenco: moral +5 | Chay: moral +1 | Diretoria: confiança +1 | Torcida: +1

#Copa do Mundo FIFA#

Victory - Austrália 1 x 2 Brasil
"Austrália abre placar no jogo de estréia, mas Igor Thiago marca o gol do desempate!"

Victory - Brasil 2 x 1 Escócia
"Excelente atuação de Riquelme que marca duas vezes, garante vitória e liderança do grupo!"

Draw - Inglaterra 2 x 2 Brasil
"Brasil pressiona abre vantagem, mas Cole Palmer faz um golaço de empate. Ainda assim, Brasil é classificado para as eliminatórias!"

Victory - Brasil 4 x 2 Canadá
"Renê marca um quase hat-trick e vira estrela da partida classificando o Brasil para as quartas de final!"

Victory - México 3 x 4 Brasil
"Apesar da expulsão de Magalhães no primeiro tempo, Brasil abre ampla vantagem com hat-trick de Igor Thiago. México busca o empate, mas vitória para o Brasil que está na semifinal!"

Defeat - Brasil 2 x 3 Argentina
"Em partida emocionante e muito disputada até a prorrogação, Argentina leva a melhor nos últimos minutos e Brasil está eliminado!"

Victory - Estados Unidos 0 x 3 Brasil
"Apesar de muitas chances do adversário, Igor Thiago marca duas vezes e Brasil vence a disputa pelo terceiro lugar da Copa do Mundo FIFA!"

Final - Argentina 2 x 1 Espanha
"Em disputa pela final do mundial, Argentina vence Espanha e é campeã do mundo."
`;
