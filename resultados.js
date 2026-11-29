/* ===================================================================
   RESULTADOS OFICIAIS
   ===================================================================
   Um jogo por linha, nesta ordem:

       rodada,mandante,visitante,gols do mandante,gols do visitante

   Use as siglas de três letras:
   FLA PAL CAP BAH FLU CRU CAM CTB RBB SAN
   BOT SAO VIT COR MIR GRE VAS INT REM CHA

   Exemplos (apague o # da frente para valer):
   # 28,SAO,INT,1,0
   # 28,GRE,PAL,0,2
   # 21,CHA,VAS,1,1

   Regras:
   - A classificação de base já inclui tudo até a 27ª rodada (17/09).
     Lance aqui só o que for da 28ª em diante, mais Chapecoense x Vasco
     da 21ª, que ainda está sem data.
   - Mandante sempre primeiro, igual à tabela da CBF.
   - Linhas em branco e linhas com # são ignoradas.
   - Lançou um jogo aqui? Ele trava no app com o placar e todo mundo
     que abrir o link vê a mesma coisa.
   =================================================================== */

window.RESULTADOS = `
   28,MIR,BOT,2,0
   28,VAS,CTB,5,0
   28,SAO,INT,1,0
   28,GRE,PAL,0,0
   28,VIT,CRU,1,3
   28,COR,FLU,1,3
29,INT,COR,2,1
29,REM,GRE,1,1
29,VIT,CHA,4,0
29,RBB,MIR,1,1
29,BOT,VAS,1,2
29,FLU,CTB,4,0
30,VAS,REM,0,0
30,SAO,VIT,2,1
30,GRE,INT,1,1
30,PAL,COR,4,1
30,BAH,MIR,1,0
30,CTB,BOT,1,1
31,MIR,INT,2,0
31,BOT,CHA,1,0
31,CAM,CTB,1,0
31,SAO,VAS,1,0
31,GRE,CRU,2,4
31,COR,VIT,1,1
32,INT,BOT,3,0
32,VIT,CAP,1,1
32,MIR,SAO,1,1
32,VAS,COR,3,2
32,CTB,GRE,0,1
33,REM,BOT,2,1
33,FLU,INT,2,1
33,VAS,FLA,1,4
33,GRE,CAP,2,0
33,COR,MIR,2,0
33,CTB,VIT,2,0
34,CHA,MIR,1,2
34,INT,CTB,1,0
34,FLA,GRE,3,1
34,CAP,VAS,1,3
34,SAO,COR,0,0
34,BOT,CAM,1,0
34,VIT,FLU,0,3
35,MIR,CAM,0,0
21,CHA,VAS,0,2
35,CTB,SAN,0,1
35,COR,BOT,4,0
35,GRE,BAH,0,0
35,VAS,INT,2,1
35,VIT,RBB,2,1
36,BAH,CTB,0,1
36,FLU,MIR,1,0
36,INT,VIT,2,5
36,BOT,SAO,1,1
36,SAN,GRE,0,2
36,CAM,COR,1,1
37,BOT,BAH,1,2
37,INT,RBB,1,0
37,COR,GRE,3,1
37,MIR,CAP,3,0
37,VIT,SAN,2,3
`;

/* Opcional: em vez de editar a lista acima, você pode publicar uma
   planilha do Google como CSV (Arquivo > Compartilhar > Publicar na web
   > valores separados por vírgula) e colar o link aqui. As colunas são
   as mesmas cinco, sem cabeçalho. Deixe vazio para usar a lista acima. */
window.PLANILHA_CSV = "";
