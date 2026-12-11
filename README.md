# Monitor de Preços

Bot de monitoramento de preços de eletrônicos e qualquer produto. A pessoa adiciona o
produto (nome, loja e link), o bot verifica o preço de tempos em tempos e o site mostra
o histórico em gráfico e um alerta de **OFERTA!** quando o preço chega no valor-alvo.

## Lojas

Amazon, Mercado Livre, Shopee, KaBuM!, Magazine Luiza, AliExpress, Pichau, Americanas,
Casas Bahia, Ponto, Extra, Carrefour, Leroy Merlin e outras.

## Categorias

Cada produto tem uma categoria — PC Gamer, Áudio, TV e Vídeo, Informática, Periféricos,
Celulares, Console, Casa Inteligente, Cozinha, Casa e Ferramentas, Outros — e o
dashboard tem filtro por categoria para achar rápido o que você quer monitorar. A linha
do projeto é: eletrônicos de consumo, peças e periféricos de PC, consoles e jogos, casa
inteligente, eletros de cozinha, áudio e gadgets.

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

## Leitura de preços — teste ao vivo (11/12/2026, desta máquina)

- **Mercado Livre:** usa a API pública oficial (`api.mercadolibre.com`) a partir do
  código do anúncio (MLB...) no link; se a API falhar, tenta ler a página. É a leitura
  mais confiável quando a API responde.
- **Shopee:** tenta a API pública de item (`api/v4/item/get`) a partir do link do
  produto; se falhar, tenta a página (que é só JavaScript e raramente traz o preço).
- **Demais lojas:** o servidor baixa a página do produto e procura o preço em JSON-LD,
  meta tags, `priceAmount` e `a-price-whole/fraction` (Amazon) e no texto da página.

| Loja | Preço | Foto | Resultado do teste |
|---|---|---|---|
| KaBuM! | ✅ R$ 699,99 | ✅ | Lê JSON-LD + og:image |
| Amazon | ✅ R$ 230,90 / R$ 4.599,00 / R$ 389,00 | ✅ | Lê `priceAmount` + galeria de imagens |
| Americanas | ✅ R$ 3.665,55 / R$ 349,00 | ✅ | Lê JSON-LD + og:image (VTEX) |
| Carrefour | ✅ R$ 2.399,00 (JSON-LD) | ✅ | Lê JSON-LD + imagem VTEX |
| Magazine Luiza | ❌ bloqueado (403) | ❌ | A loja nega o acesso a este servidor |
| Pichau | ❌ bloqueado (403) | ❌ | A loja nega o acesso a este servidor |
| Mercado Livre | ❌ API 403 / página sem preço no HTML | ❌ | API bloqueada a partir deste IP (datacenter) — **precisa de teste no Render** |
| Shopee | ❌ API 403 / página sem preço no HTML | ❌ | Página é só JavaScript; API negou — **precisa de teste no Render** |
| AliExpress | ❌ página de bloqueio/CAPTCHA | ❌ | A loja devolve uma página de bloqueio (2,4 KB) |
| Leroy Merlin | ❌ bloqueado (403) | ❌ | A loja nega o acesso a este servidor |
| Casas Bahia | ❌ bloqueado (403) | ❌ | Mesma plataforma do Extra/Ponto; nega o acesso |
| Ponto | ❌ bloqueado (403) | ❌ | Mesma plataforma do Extra/Casas Bahia; nega o acesso |
| Extra | ❌ bloqueado (403) | ❌ | Testado no servidor: acesso negado |

### Limitação honesta

Lojas com proteção anti-robô podem bloquear a leitura a partir de um servidor na
nuvem — o bloqueio depende do IP de onde o site está rodando, então uma loja bloqueada
nesta máquina pode funcionar no Render (e vice-versa). Quando a leitura automática
falha, o produto mostra **"não foi possível ler o preço agora"** com o motivo — o
site nunca inventa um preço. Nesses casos, use o registro manual de preço.

## Exemplos

O site nasce com 12 produtos de exemplo (eletrônicos, PC gamer, console, casa
inteligente, cozinha e ferramentas), todos com link real da página do produto e
marcados como exemplo. Os preços só aparecem depois da primeira verificação
automática — nenhum preço de exemplo é inventado.

## Rodar localmente

```bash
npm install
npm run build
npm start
```

O site fica em `http://localhost:3000`. Para desenvolvimento do frontend, `npm run dev`
sobe o Vite na porta 5173 com proxy para a API.

## Deploy (Render)

O repositório tem um `render.yaml` (plano free): o Render faz o build e sobe o
servidor, que serve a API e o frontend juntos. Cada push na branch `main` faz o
Render atualizar o site sozinho.

> Atenção: no plano free do Render o disco é efêmero — os produtos e o histórico
> ficam salvos em `data/store.json` no servidor e podem ser perdidos quando a
> instância reinicia ou dorme. Para guardar o histórico para sempre, o próximo
> passo é ligar um banco de dados (PostgreSQL).

## Stack

React + Vite + TypeScript + Tailwind no frontend; Node + Express no servidor.
