# BRAND.md

Visual system do site. Valores travados, nao sugestoes. Reler antes de qualquer mudanca visual. Sem travessao e sem meia-risca em nenhum texto do site, inclusive alt, meta description e 404.

## Material (de onde a paleta saiu)

"Papel de caderno e a tinta de caneta do logo do dono: bege de folha, marinho de tinta e o dourado do K."
Derivada do logo do dono (K dourado e marinho). Nenhuma cor veio de paleta de framework.

## Tokens de cor

Dois modos, claro e escuro, na mesma estrutura de variaveis. Todo par foi medido (WCAG).

| Token | Claro | Escuro |
|---|---|---|
| `--ground` | `#F6EEDD` | `#1D3158` |
| `--surface` | `#EDE3CC` | `#2C4781` |
| `--text` | `#1B2A4A` | `#F6EEDD` |
| `--muted` | `#4A5673` | `#C3CCDF` |
| `--accent` | `#D48817` | `#E19A2B` |
| `--on-accent` | `#1B2A4A` | `#1B2A4A` |
| `--line` | `#1B2A4A` | `#0E1832` |

Contraste medido (claro / escuro): texto sobre fundo 12.3 / 11.1, apoio sobre fundo 6.3 / 8.0, texto sobre superficie 11.1 / 7.8, destaque sobre fundo 2.5 / 5.4, rotulo sobre destaque 5.0 / 6.0.

Compromissos aceitos, nao arrumar:
- Claro: dourado sobre bege tem 2.5 para 1. O contorno marinho de 3px carrega a borda do botao. O rotulo sobre o dourado passa (5.0).
- Escuro: o contorno `--line` tem 1.4 para 1 contra o fundo, de proposito (contorno escuro estilo desenho). Quem separa elemento de fundo e o preenchimento mais claro e o texto.
- Anel de foco: sempre `--accent` com 3px, offset 3px, nunca removido. No escuro passa 5.4.

Orcamento do destaque (`--accent`): botao principal, anel de foco, um detalhe do mascote. Links no texto usam `--text` com sublinhado, nao o dourado.

Modo inicial segue `prefers-color-scheme`. Um seletor claro/escuro fica sempre visivel. A escolha e guardada no navegador, e a pagina funciona sem isso.

## Tipografia

- Titulos: Baloo 2, pesos 600 e 800.
- Texto: Lexend, pesos 400 e 600.
- Somente esses dois pesos por familia. Nada de italico.
- Escala, razao 1.333 sobre corpo de 17px: 17, 23, 30, 40, 54. Hero: `clamp(40px, 7vw, 64px)`.
- Letter-spacing: 0 nos titulos, 0 no corpo. Lexend ja e larga.
- Espacamento: base de 8px, todo vao e um passo dessa base.
- Medida de leitura: 65 caracteres no maximo em texto corrido.
- Formulas e matematica em Lexend 600, nunca em imagem.
- Padroes de `standards.md` quebrados de proposito: nenhum.

## Estilo de desenho

Contorno grosso e bem definido (3px nos botoes e no mascote, 2px nos cartoes) e linha fina (1px) para detalhe, como esquema feito a mao. Raio 14px nos botoes, 14px nos cartoes. Sombra dura deslocada (4px 4px 0 `--line`), sem blur. Sem gradiente. Sem vidro.

## O que carrega a pagina

Os desenhos feitos a mao (o conteudo explicado em esquemas) e o mascote. Os desenhos sao entregues pelo dono. Ate chegarem, nenhum espaco de desenho aparece vazio: a secao fica mais curta, nunca com caixa de imagem falsa.

## Composicao

Varias paginas, mesma qualidade em todas. Estrutura de cada pagina: cabecalho, uma coluna de leitura decidida, rodape.

Em uma frase: titulo grande alinhado a esquerda, as duas escolhas lado a lado logo abaixo, o mascote vivendo na borda inferior da tela, nada centralizado por padrao.

Home: titulo, os dois botoes de modo (3 coisas no heroi, nenhuma a mais). Depois de escolher o modo, a busca e a navegacao por categoria aparecem.

## Gutter e camadas

Gutter: 20px abaixo de 640px, 40px acima. Todo elemento que encosta na borda usa esse valor: cabecalho, primeira letra do titulo, rodape, borda da secao mais larga. Exato.

Camadas, de tras para frente:
1. chao, `--ground`, z-index 0
2. estrutura (linhas, desenhos de fundo), z-index 1
3. conteudo, z-index 10
4. cabecalho e seletores (alto-falante, tema), z-index 20
5. mascote, `pointer-events: none`, z-index 30
6. borracha e balao de fala, z-index 40

## Easing e tempo (exatos)

- Entrada: `cubic-bezier(.2, .8, .2, 1)`.
- Interacao: `cubic-bezier(.3, 1.5, .5, 1)`.
- Nenhuma outra curva no site. So `transform` e `opacity` animam.

## Coreografia da home (ao carregar, uma vez, total abaixo de 1.3s, termina nos botoes)

| Elemento | Movimento | Duracao | Atraso |
|---|---|---|---|
| Cabecalho | fade | 400ms | 80ms |
| Titulo | sobe 14px e aparece | 600ms | 150ms |
| Botao "Me salva!" | sobe 14px e aparece | 500ms | 450ms |
| Botao "Me ensina!" | sobe 14px e aparece | 500ms | 560ms |

A pagina esta completa se a animacao nunca rodar: o estado de repouso vem primeiro e a entrada parte dele. Nada anima ao rolar. Com `prefers-reduced-motion`, tudo aparece de uma vez, no estado de repouso.

## Inventario de interacao

Se um comportamento nao esta aqui, ele nao existe. Se um controle nao esta aqui, ele nao entra.

| O que | Gatilho | Comportamento |
|---|---|---|
| Botao (qualquer) | hover | sobe 2px e gira -1 grau, sombra vai de 4px para 6px, 120ms, curva de interacao, som curto "pluft" |
| Botao (qualquer) | press | desce 3px, sombra vai para 1px, som curto "pop" |
| Botao (qualquer) | foco por teclado | anel `--accent` 3px, offset 3px |
| Escolha de modo e categorias | mover o mouse entre opcoes | o destaque desliza de uma opcao para a outra, 160ms, curva de interacao, nao pisca |
| Busca | digitar | resultados por titulo e por apelido do assunto, sem acento, tolerante a erro de digitacao |
| Cartao de assunto | hover | borda e sombra como no botao |
| Baixar PDF | clique | baixa o arquivo, som "pop" |
| Alto-falante | clique | liga e desliga o som, estado guardado. Sempre visivel. Padrao: ligado |
| Tema claro e escuro | clique | troca o modo, guardado |
| Dúvidas comuns | clique no item | abre e fecha |
| Borracha | clique | apaga o mascote, ver abaixo |
| Link do WhatsApp | clique | abre `wa.me` com mensagem inicial pronta |

Som: sintetizado por codigo (Web Audio), sem arquivos de audio, volume baixo. Navegadores so liberam audio depois do primeiro clique ou toque, entao o som comeca ali. O alto-falante cumpre o controle de audio exigido pela acessibilidade.

## Elemento de assinatura: o mascote (construir como especificado, nao simplificar)

**O que e:** um triangulo retangulo com pernas e bracinhos, desenhado a mao, que fala e da sugestoes ao aluno conforme o ambiente (a pagina em que esta).

**Onde vive:** em qualquer pagina, na camada 5, andando pela borda inferior da tela.

**O que faz, passo a passo:**
1. Gatilho: 20000ms (exato) sem nenhum movimento de mouse, toque, tecla ou rolagem.
2. O contorno do triangulo e desenhado como se um traco fosse puxado (stroke-dashoffset), 1400ms, contorno 3px `--line`, preenchimento `--accent`.
3. Olhos aparecem um depois do outro, 150ms cada, e a boca e desenhada em 300ms.
4. Acorda: espreguica e estica (scale 1.0 para 1.12 e volta), 400ms, curva de interacao.
5. Sai andando ao longo da borda inferior a 60px por segundo, ciclo de pernas de 3 quadros a cada 180ms, bracos balancando.
6. Fala: um balao com uma sugestao por vez, trocando a cada 8000ms, mais a primeira assim que acorda. As falas sao escritas pelo dono, por pagina, no campo `mascote` do conteudo. Sem fala escrita para a pagina, ele anda e nao fala. Nenhuma fala e gerada por IA nem inventada.
7. Qualquer movimento do usuario depois que ele acordou nao o interrompe.

**Borracha:** botao visivel (icone de borracha) enquanto o mascote existe. Clique: uma borracha varre o mascote em 600ms, ele sai da tela, e nao volta nessa sessao (guardado na sessao, a pagina funciona sem isso). A borracha tem foco, nome acessivel e funciona por teclado.

**No celular (375px):** escala 0.7, anda acima da area dos botoes, nao cobre nenhum controle. O balao tem no maximo duas linhas.

**Com `prefers-reduced-motion`:** apos 20000ms ele aparece ja pronto e parado no canto inferior, com a fala e a borracha. Sem desenho, sem andar.

**Acessibilidade:** o mascote nao recebe foco nem leitura obrigatoria. O balao e `aria-live="polite"`. Ele nunca cobre botao, busca ou PDF.

## Regras de icone

Nenhum icone decorativo. Sao permitidos: alto-falante, tema claro e escuro, borracha, download e setinha de abrir. Todos desenhados no mesmo estilo de contorno do site.

## Pontos exatos (nao arredondar)

20000ms de inatividade, 60px por segundo, gutter de 20px e 40px, razao 1.333, as duas curvas, o contorno de 3px, a sombra de 4px e 6px.
