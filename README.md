# Tá Barato?

> **No ar, testável agora (GitHub Pages):** https://morgadoxss.github.io/monitor-de-precos/ · **Portfólio:** https://morgadoxss.github.io/portfolio/ · **Autor:** Guilherme Broggio Sousa ([@Morgadoxss](https://github.com/Morgadoxss))

![Tela real do Tá Barato?](docs/preview.jpg)

Eu criei o Tá Barato? para acompanhar preço de eletrônico sem ficar abrindo loja por loja: busco o produto uma vez, comparo as lojas e deixo o site vigiando até cair no preço que eu quero pagar.

Comparador de preços estilo Buscapé + monitor de preços de eletrônicos e qualquer
produto. **Busque qualquer produto** e veja o preço nas lojas ao mesmo tempo, com o
menor preço em destaque — e toque em **Monitorar** para acompanhar o preço dele de
tempos em tempos. O site mostra o histórico em gráfico e um alerta de **OFERTA!**
quando o preço chega no valor-alvo.

## Estudo de caso

- **Problema:** o mesmo eletrônico muda de preço entre lojas e promoções boas somem rápido; conferir Amazon, Americanas e Carrefour manualmente todo dia não funciona.
- **O que eu fiz:** criei um comparador e monitor de preços (React, TypeScript e Node) que consulta múltiplas lojas, destaca o menor preço, registra o histórico em gráfico e dispara alerta no site ao atingir o preço-alvo.
- **Resultado:** comparador no ar no GitHub Pages, testável agora para pesquisar produtos, acompanhar histórico de variação e configurar alertas de oferta em uma única tela.

## Busca (estilo Buscapé)

A barra de busca fica no topo do site. O servidor procura o termo na Amazon,
Americanas e Carrefour em paralelo e devolve até **30 resultados por loja**
(até 90 no total), unificados e ordenados pelo menor preço — o mais barato ganha
o selo **Menor preço**. Cada resultado tem foto, loja, preço e o botão
**Monitorar** (entra para o monitoramento em 1 toque, com preço e foto já
preenchidos). Se uma loja bloquear a busca, a seção dela avisa honestamente —
o site nunca inventa resultados.

- **Amazon:** lê a página de busca (`/s?k=...`) — título, foto e preço de cada
  resultado (`a-price`/`a-offscreen`); se as primeiras páginas trouxerem menos
  de 30 resultados, completa com as páginas 2 e 3.
- **Americanas e Carrefour:** usam a API de busca inteligente da VTEX
  (`intelligent-search`, `pageSize=30`), com fallback da Americanas para a API
  de catálogo quando a busca inteligente devolve zero resultados.

Cada produto monitorado também tem o botão **Ver em outras lojas**, que busca o
nome dele nas 3 lojas e mostra o comparativo lado a lado.

## Lojas

Amazon, Americanas e Carrefour — só entram no site lojas que permitem a leitura
automática de preço e foto a partir do servidor onde o site roda. Dá para adicionar
produto de "Outra loja" também: o site tenta a leitura genérica e, se a loja
bloquear, mostra o aviso e aceita o registro manual do preço.

### Lojas removidas (11/12/2026)

Mercado Livre, Shopee, KaBuM!, Magazine Luiza, AliExpress, Pichau, Casas Bahia,
Ponto, Extra e Leroy Merlin foram tiradas do site porque bloqueiam a leitura de
preço e foto a partir do servidor no Render (HTTP 403 ou CAPTCHA). A KaBuM! lia
preço a partir de outra máquina, mas bloqueia o IP do Render — por isso também
saiu: o que vale é o que funciona no ar. Casas Bahia, Ponto, Extra e Magazine
Luiza também foram testadas para a **busca** em 11/12/2026 (API de busca
inteligente da VTEX e página de busca da Magazine Luiza) e bloquearam do mesmo
jeito (403 / conexão recusada) — por isso a busca cobre só Amazon, Americanas e
Carrefour. Submarino, Shoptime e Mercado Livre também foram testados para a
**busca** em 11/12/2026 e ficaram de fora: o Submarino não responde a partir do
servidor (domínio inalcançável), o Shoptime hoje redireciona para a Americanas
(a marca foi incorporada) e a API de busca do Mercado Livre devolve 403 — já
tinha sido confirmada bloqueada também a partir do Render.

## Categorias

Cada produto tem uma categoria — PC Gamer, Áudio, TV e Vídeo, Monitores,
Informática, Periféricos, Celulares, Console, Casa Inteligente, Cozinha, Casa e
Ferramentas, Processadores, Placas-mãe, Memória RAM, Armazenamento, Fontes,
Software e Jogos, Outros — e o dashboard tem filtro por categoria para achar
rápido o que você quer monitorar. A linha do projeto é: eletrônicos de consumo,
peças e periféricos de PC, consoles e jogos, casa inteligente, eletros de
cozinha, áudio e gadgets.

## Como funciona

- **Adicionar produto:** nome, loja, link do produto, categoria, preço-alvo (opcional)
  e link da foto (opcional — se vazio, o site tenta buscar a foto na loja).
- **Foto do produto:** cada card mostra a foto (og:image, JSON-LD ou galeria da loja).
  Quando não dá para obter a foto, o card mostra uma caixa neutra "Sem foto disponível"
  — nunca um ícone de imagem quebrada.
- **Verificação automática:** ao subir, o servidor busca preço e foto de todos os
  produtos que ainda não têm preço, sem ninguém precisar clicar em nada. Ao adicionar
  um produto, a busca começa em segundo plano e o preço entra sozinho em segundos.
- **Verificar preços agora:** verifica todos os produtos de uma vez; também dá para
  verificar um produto só.
- **Alertas no site:** produtos no preço-alvo ou abaixo aparecem na seção "Ofertas agora"
  e com o selo **OFERTA!**.
- **Histórico:** cada verificação registrada gera um ponto no gráfico de preços.
- **Preço manual:** se a loja bloquear a leitura automática, dá para registrar o preço
  na mão em cada produto.

## Leitura de preços — teste ao vivo (11/12/2026, no Render)

O servidor baixa a página do produto e procura o preço em JSON-LD, meta tags,
`priceAmount` e `a-price-whole/fraction` (Amazon) e no texto da página. A foto vem
de `og:image`, JSON-LD ou da galeria da loja.

| Loja | Preço | Foto | Resultado do teste no Render |
|---|---|---|---|
| Amazon | ✅ R$ 230,90 / R$ 4.599,00 / R$ 389,00 | ✅ | Lê `priceAmount` + galeria de imagens |
| Americanas | ✅ R$ 3.665,55 / R$ 349,00 | ✅ | Lê JSON-LD + og:image (VTEX) |
| Carrefour | ✅ R$ 887,02 | ✅ | Lê JSON-LD + imagem VTEX |

Removidas após o teste no Render: Mercado Livre (API bloqueada e página sem preço
no HTML), Shopee (CAPTCHA), KaBuM! (403 no Render), Magazine Luiza (403), Pichau
(403), Leroy Merlin (403), Casas Bahia / Ponto / Extra (403) e AliExpress
(CAPTCHA).

### Limitação honesta

Lojas com proteção anti-robô podem bloquear a leitura a partir de um servidor na
nuvem — o bloqueio depende do IP de onde o site está rodando. A KaBuM! é o exemplo:
lia preço a partir da máquina de desenvolvimento, mas bloqueia o IP do Render, por
isso foi removida. Quando a leitura automática falha, o produto mostra
**"não foi possível ler o preço agora"** com o motivo — o site nunca inventa um
preço. Nesses casos, use o registro manual de preço.

Atenção: na Amazon, o preço da caixa de compra nem sempre vem no HTML estático —
em alguns produtos ele só aparece via JavaScript. Nesses casos o site mostra o
aviso honesto em vez de pegar o preço de outro produto do carrossel ("quem viu
também comprou"): a leitura da Amazon só vale o preço que está na região da caixa
de compra ou no JSON estruturado da página. Por isso alguns produtos foram
trocados no catálogo de exemplos por outros equivalentes que leem de verdade
(11/12/2026).

## Exemplos

O site nasce com 3.226 produtos de exemplo na linha do projeto — TVs,
monitores, notebooks, smartphones, teclados, mouses, placas de vídeo,
processadores, placas-mãe, memória RAM, armazenamento, fontes, gabinetes,
consoles, controles e jogos, headsets, fones Bluetooth, microfone, webcam,
eletros de cozinha, casa inteligente e software/jogos — todos com link real
da página do produto e marcados como exemplo. Os 51 exemplos originais
ganham preço e foto na primeira verificação automática; os demais já nascem
com o preço verificado e a foto (colheita programática nas buscas das lojas,
scripts/harvest.mjs — nenhum preço de exemplo é inventado). Enquanto um
produto ainda não tem preço nem foto, o card mostra "Buscando preço e foto…"
e a página se atualiza sozinha até a verificação terminar. O dashboard mostra
60 produtos por vez (botão "Carregar mais") e a verificação completa de
preços roda em lotes de 50 pelo botão "Verificar preços agora", com progresso
na tela — verificar 3.000+ produtos de uma vez travaria o servidor.

## Rodar localmente

```bash
npm install
npm run build
npm start
```

O site fica em `http://localhost:3000`. Para desenvolvimento do frontend, `npm run dev`
sobe o Vite na porta 5173 com proxy para a API.

## Deploy

O site ativo está publicado no **GitHub Pages** em https://morgadoxss.github.io/monitor-de-precos/.

Para rodar a API de busca/monitoramento com servidor próprio, o repositório mantém um `render.yaml` opcional (plano free): o Render faz o build e sobe o servidor, que serve a API e o frontend juntos.

> Atenção: no plano free do Render o disco é efêmero — os produtos e o histórico
> ficam salvos em `data/store.json` no servidor e podem ser perdidos quando a
> instância reinicia ou dorme. Para guardar o histórico para sempre, o próximo
> passo é ligar um banco de dados (PostgreSQL).

## Stack

React + Vite + TypeScript + Tailwind no frontend; Node + Express no servidor.

## Autor

Desenvolvido por **Guilherme Broggio Sousa** ([@Morgadoxss](https://github.com/Morgadoxss)), estudante de Análise e Desenvolvimento de Sistemas (UMC) em Suzano/SP.
