# Monitor de Preços

Bot de monitoramento de preços de eletrônicos e qualquer produto. A pessoa adiciona o
produto (nome, loja e link), o bot verifica o preço de tempos em tempos e o site mostra
o histórico em gráfico e um alerta de **OFERTA!** quando o preço chega no valor-alvo.

## Lojas

Amazon, Mercado Livre, Shopee, KaBuM!, Magazine Luiza, AliExpress, Pichau e outras.

## Como funciona

- **Adicionar produto:** nome, loja, link do produto e preço-alvo (opcional).
- **Verificar preços agora:** o servidor lê o preço atual de cada produto.
- **Alertas no site:** produtos no preço-alvo ou abaixo aparecem na seção "Ofertas agora"
  e com o selo **OFERTA!**.
- **Histórico:** cada verificação registrada gera um ponto no gráfico de preços.
- **Preço manual:** se a loja bloquear a leitura automática, dá para registrar o preço
  na mão em cada produto.

## Leitura de preços

- **Mercado Livre:** usa a API pública oficial (`api.mercadolibre.com`) a partir do
  código do anúncio (MLB...) no link. É a leitura mais confiável.
- **Demais lojas:** o servidor baixa a página do produto e procura o preço em JSON-LD,
  meta tags e no texto da página.

### Limitação honesta

Lojas como Amazon, Shopee, AliExpress, KaBuM!, Magazine Luiza e Pichau usam proteção
anti-robô (bloqueio, CAPTCHA, páginas com JavaScript). Quando a leitura automática
falha, o produto mostra **"não foi possível ler o preço agora"** com o motivo — o
site nunca inventa um preço. Nesses casos, use o registro manual de preço.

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
servidor, que serve a API e o frontend juntos.

> Atenção: no plano free do Render o disco é efêmero — os produtos e o histórico
> ficam salvos em `data/store.json` no servidor e podem ser perdidos quando a
> instância reinicia ou dorme. Para guardar o histórico para sempre, o próximo
> passo é ligar um banco de dados (PostgreSQL).

## Stack

React + Vite + TypeScript + Tailwind no frontend; Node + Express no servidor.
