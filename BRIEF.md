# BRIEF.md

Referencia visual em `BRAND.md`. Aqui ficam o resto das decisoes. Sem travessao e sem meia-risca em nenhum texto gerado, inclusive alt, meta description e 404. Use virgula, ponto final ou duas frases. Hifen em palavra composta pode.

## PROJETO

Site para: professor particular de matematica e fisica, com espaco proprio de reforco e aulas em escola. Idioma: portugues do Brasil (`lang="pt-BR"`).
Leitor principal: o aluno de matematica e fisica. Os pais entram por uma porta separada.
Tom: divertido na navegacao, rigoroso no conteudo e na metodologia.
Trabalho da pagina: o aluno escolhe entre aprender de verdade e ser salvo na vespera da prova.
Acao que o aluno deve tomar: escolher o modo e baixar o PDF da aula.
Acao do pai ou da mae: falar com o professor pelo WhatsApp.

## STACK

Gerador de site estatico com colecoes de conteudo em Markdown, sem JavaScript no cliente por padrao. Recomendacao: Astro. Motivo: o acervo e o blog crescem por arquivos de texto que o dono atualiza, e o site continua leve. JavaScript so no mascote, no som, na busca e nos seletores. Hospedagem em qualquer servico que reconstroi a partir do git, com SSL e dominio proprio.

## ESTRUTURA E PAGINAS

Varias paginas, todas com a mesma qualidade:
1. Inicio: titulo e os dois modos.
2. Modo (Me salva ou Me ensina): busca e navegacao guiada por categoria.
3. Assunto: tudo de um conteudo, conforme o modo.
4. Duvidas comuns: o dono escreve e atualiza.
5. Blog: artigos do dono, com data.
6. Para os pais: metodologia, servicos, WhatsApp.
7. 404.

Modelo de conteudo de um assunto, escrito pelo dono em arquivo:
- `titulo`, `area` (matematica ou fisica)
- `apelidos`: como o aluno chama aquilo, por exemplo "numero em cima" para potenciacao. A busca encontra por esses apelidos.
- Modo "Me salva": lista rapida em PDF, macetes e formulas.
- Modo "Me ensina": videoaula, PDF completo, explicacao, lista de exercicios de fixacao.
- `mascote`: as falas do mascote nessa pagina.

A busca acha por titulo e por apelido, sem acento, tolerante a erro de digitacao. Nao e IA: so acha o que o dono anotou.

## CONTEUDO (escrito pelo dono, usar literalmente)

**Titulo da home:** E aí? Bora aprender o que hoje?
**Apoio:** nenhum. Os dois botoes cumprem esse papel.
**Acao, botao 1:** "Me salva!" com a linha "Minha prova tá chegando." Leva ao modo de treino rapido.
**Acao, botao 2:** "Me ensina!" com a linha "Eu quero saber de tudo." Leva ao modo de aprender de verdade.
**Metodologia (pagina dos pais):** descobrir as fragilidades do aluno, resolvê-las, numa linguagem acessível, a que o aluno entende.
**Servicos (pagina dos pais):** aula individual, reforço no espaço do professor, aulas avulsas e planos.
**Evidencia:** alunos que tiravam notas 1 e 2 chegaram a notas 8, 9 e 10 estudando com a orientação do professor. Sem numero por aluno, sem depoimento, sem logo de escola. O texto exato dessa evidencia o dono aprova antes de ir ao ar.
**Contato:** WhatsApp, com mensagem inicial pronta.

Nao mover texto entre as areas. Nao colocar uma quarta coisa no heroi (titulo mais os dois botoes sao tres). Usar este texto literalmente. Nao acrescentar titulos, slogans, legendas, textos de alt em prosa ou frases explicativas que nao estejam aqui. Nada na pagina explica por que a pagina e como e. Se uma secao parecer pedir mais palavras, pergunte ao dono.

Rotulos de navegacao propostos (o dono confirma): Início, Dúvidas comuns, Blog, Para os pais.

## FORA DA VERSAO 1 (NAO-OBJETIVOS)

Sem pagamento, sem login ou area restrita, sem comentarios, sem upload do aluno, sem chat com IA. A estrutura fica pronta para receber uma area restrita depois (conteudo organizado por pasta e por assunto). Estados de transicao e o mascote nao estao nesta lista.

## O QUE O DONO AINDA PRECISA ENTREGAR

Sem isto o site nao termina:
- Nome do site e dominio.
- Os desenhos e o mascote finais. Enquanto nao chegam, o mascote roda com um desenho simples feito em codigo, substituivel pelo do dono. Nenhum espaco de desenho aparece vazio.
- Numero do WhatsApp e a mensagem inicial.
- Detalhes dos planos (o que cada um inclui) para a pagina dos pais.
- Os primeiros assuntos, com PDF e video, e as falas do mascote por pagina.
- Texto aprovado da evidencia dos resultados.

## DESIGN

Tudo em `BRAND.md`. Cores, fontes, curvas, camadas, coreografia, interacoes e mascote estao travados. Substituir qualquer valor por nome de paleta de framework ou por algo que "ficou melhor" e a unica mudanca que desfaz este brief.

## PISO DE QUALIDADE

Responsivo ate 375px. Foco visivel por teclado, ordem de tab igual a ordem visual. Contraste WCAG AA. `prefers-reduced-motion` respeitado. Lighthouse mobile 95 ou mais, contando fontes e mascote. Alto-falante sempre visivel. 404 inconfundivelmente deste site: mesmo cabecalho, mesmos tokens, mesma letra, mesmo rodape, uma frase simples sobre o que aconteceu, link para o inicio e a acao principal. Status 404 de verdade, nao 200. Metadados completos em cada pagina: title, description, canonical, `lang`, Open Graph e JSON-LD. Sitemap e robots.

## TODO CONTROLE FUNCIONA

Todo botao, link, aba, seletor e campo faz o que parece fazer. Se algo nao foi construido, tire o controle. Nada de `href="#"`, nada de campo sem destino.

## TODO ELEMENTO SE JUSTIFICA

Para tudo que voce acrescentar por conta propria, diga em uma frase o que aquilo faz pelo leitor. Isso vale para etiquetas em pilula, rotulos acima de titulo, marcadores 01 / 02 / 03, divisores, icones e cartoes. Se uma secao parece vazia, deixe-a mais curta. Nao invente estatistica, depoimento, logo de cliente ou grafico. Isso e sobre o que voce acrescenta sozinho. O que o dono pedir, construa.

## RODAPE

Versao e data da ultima atualizacao, no rodape e no JSON-LD, de uma unica fonte. Ano do copyright gerado, nunca digitado.

## COMO TRABALHAR COMIGO

Construa no padrao do cliente que mais paga. Ao entregar, mostre: hover e foco do botao principal, do menu e de um cartao; a pagina em 375px; a 404 vinda de uma URL que nao existe; cada controle clicado; o mascote aparecendo apos 20 segundos parado, o contorno sendo desenhado, andando, falando e sendo apagado pela borracha.
Uma preocupacao por vez. Commit a cada passo que funciona, com mensagem descritiva. Nao refatore o que eu nao pedi. Nao troque tokens nem fontes por algo que voce prefira. Nao ofereca passos que exigem minhas contas ou credenciais. Pergunte antes de supor qualquer coisa sobre meu conteudo.
