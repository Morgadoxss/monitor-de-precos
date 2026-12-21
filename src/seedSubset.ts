// Subconjunto estratificado de server/seedData.ts (272 produtos reais com
// preço e foto verificados — 16 por categoria, 136 Americanas + 136 Carrefour)
// para manter o bundle do GitHub Pages rápido e leve (~120 KB).
import type { CategoryId, StoreId } from '../shared/types'

export interface SeedDef {
  name: string
  store: StoreId
  url: string
  targetPrice: number
  category: CategoryId
  price?: number
  imageUrl?: string | null
  checkedAt?: string
}

export const SEED_SUBSET: SeedDef[] = [
  {
    "name": "Smart TV 43\" Semp 4K UHD LED 43S62 Google TV 2025 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-43--semp-4k-uhd-led-43s62-google-tv-2025-8405005/p",
    "targetPrice": 1610,
    "category": "tv-video",
    "price": 1799,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37694754/image-31872e1c0f9e4709a289701228ba31c8.jpg?v=639227449669770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV Philco 43 Full HD Roku TV P43cra (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-philco-43-full-hd-roku-tv-p43cra-mp957990207/p",
    "targetPrice": 1480,
    "category": "tv-video",
    "price": 1654.44,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215771850/image-0.jpg?v=639186918170570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV 4K LG 43\" 43UA7500PSA webOS Alexa Bluetooth Wi-Fi 3 HDMI (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-43--lg-4k-ultra-hd-43ua7500psa-webos-25-ai-processor-4k-gen8-com-alexa-3-hdmi-8296761/p",
    "targetPrice": 1700,
    "category": "tv-video",
    "price": 1899,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36976199/image-5840d250e63941c1a42b45254b346260.jpg?v=639149934606630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Smart TV 43\" QLED Full HD Q5F 2025 Xbox Cloud Gaming Canais Gratuitos HDR Som em Movimento Virtual Compatível com Alexa (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/samsung-smart-tv-43-qled-full-hd-q5f-2025-xbox-cloud-gaming-canais-gratuitos-hdr-som-em-movimento-virtual-compativel-com-alexa-4413970/p",
    "targetPrice": 1700,
    "category": "tv-video",
    "price": 1899.91,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214426504/4413970_1.jpg?v=639136639458230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV Samsung 43 LED Full HD HDR LH43BET HDMI Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-samsung-43-led-full-hd-hdr-lh43bet-hdmi-preto-xayzsecla5d7dow9/p",
    "targetPrice": 2220,
    "category": "tv-video",
    "price": 2469,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/33197819/Smart-TV-Samsung-43-LED-Full-HD-HDR-LH43BET-HDMI-Preto.jpg?v=638930324452900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV TCL 43\" 43S5K FHD QLED HDR10 Google Tv (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-tcl-43-43s5k-fhd-qled-hdr10-google-tv-3958647/p",
    "targetPrice": 1610,
    "category": "tv-video",
    "price": 1799,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/194193279/3958647_1.jpg?v=638895647871600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV LG 43 4K UHD HDR LED Wi-Fi 43UR781C ThinQ Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-lg-43-4k-uhd-hdr-led-wi-fi-43ur781c-thinq-preto-i9vje5qvq4vjcrb7/p",
    "targetPrice": 2330,
    "category": "tv-video",
    "price": 2599,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/34362630/Smart-TV-LG-43-4K-UHD-HDR-LED-Wi-Fi-43UR781C-ThinQ-Preto.jpg?v=638865614976470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV HQ 43\" Full HD Tela Sem Bordas Android 12 Design Slim HQS43NKHM (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-hq-43-full-hd-tela-sem-bordas-android-12-design-slim-hqs43nkhm-mp938891106/p",
    "targetPrice": 1290,
    "category": "tv-video",
    "price": 1443.33,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/191203991/image-0.jpg?v=638820480277470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV 43\" HQ Full HD HDR tela sem bordas Android 11 design Slim Processador Quad Core Espelhamento de tela (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-43-hq-full-hd-hdr-tela-sem-bordas-android-11-design-slim-processador-quad-core-espelhamento-de-tela--175t32906r2j2705/p",
    "targetPrice": 2350,
    "category": "tv-video",
    "price": 2611.76,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35726063/Smart-TV-43--HQ-Full-HD-HDR-tela-sem-bordas-Android-11-design-Slim-Processador-Quad-Core-Espelhamento-de-tela.jpg?v=638895629403230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart Tv Aiwa Android Full Hd 43\" Bivolt (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-aiwa-android-full-hd-43-bivolt-mp950870640/p",
    "targetPrice": 1880,
    "category": "tv-video",
    "price": 2099,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/185450675/image-0.jpg?v=638754540197230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV Full HD AOC Roku TV 43\" LED Wi-Fi Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-43--full-hd-aoc-roku-tv-hdmi-1-usb-wifi-conversor-digital/p",
    "targetPrice": 1390,
    "category": "tv-video",
    "price": 1549,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37905569/TV43SMARTFULLHDAOCROKU.jpg?v=639300847642970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV Toshiba QLED Full HD 43 Polegadas com Processador HG, Inteligência Toshiba AI e Áudio Potente Multicanal 43V45SS Bivolt (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-toshiba-qled-full-hd-43-polegadas-com-processador-hg-inteligencia-toshiba-ai-e-audio-potent-mp958574930/p",
    "targetPrice": 1610,
    "category": "tv-video",
    "price": 1788.89,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218137734/image-0.jpg?v=639287236044170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV 4K QLED TCL 50P7L Google TV 50\" Bluetooth Wi-Fi (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-50--tcl-4k-uhd-qled-50p7l-google-tv-2026-8387626/p",
    "targetPrice": 2330,
    "category": "tv-video",
    "price": 2599,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37549340/image-13b7d58d5b6e4a3ea3252d99423ee463.jpg?v=639172969068400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV LG 43\" 4K UHD Nano AI LED com HDR e Inteligência Artificial 43UN85CBPSA.AWZ (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-lg-43-4k-uhd-nano-ai-led-com-hdr-e-inteligencia-artificial-43un85cbpsa-awz-mp958259338/p",
    "targetPrice": 1650,
    "category": "tv-video",
    "price": 1834,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216974123/image-0.jpg?v=639262194193800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV 4K Philco PTV50G7PR2CSB LED Roku TV Dolby Audio 50\" Prata (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smart-tv-philco-50-ptv50g7pr2csb-4k-roku-tv-led-dolby-audio-7493618979/p",
    "targetPrice": 1790,
    "category": "tv-video",
    "price": 1999,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36912075/Novo-Projeto.jpg?v=639131759392170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart TV LG 43LR670 Full HD 43\" WebOS 23 ThinQ AI e Processador AI α5 Gen6 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smart-tv-lg-43lr670-full-hd-43-webos-23-thinq-ai-e-processador-ai-a5-gen6-mp958357388/p",
    "targetPrice": 1810,
    "category": "tv-video",
    "price": 2019.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217362088/image-0.jpg?v=639277010344100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer LG UltraGear 24GN60R-B 24” (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-lg-ultragear-24gn60r-b-24”-8409565/p",
    "targetPrice": 890,
    "category": "monitores",
    "price": 999,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37731433/image-4b4e04720da047949af728038316f232.jpg?v=639250740397830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Branco 27\" Curvo 1ms, 180hz, Amd Freesync, Full Hd, Hdmi, Dp, Frameless Hq Premium Hqw27c18 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-gamer-branco-27-curvo-1ms-180hz-amd-freesync-full-hd-hdmi-dp-frameless-hq-premium-hqw27c18-mp955623954/p",
    "targetPrice": 860,
    "category": "monitores",
    "price": 959,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/206708863/image-0.jpg?v=638987322699530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Acer Nitro QG270 S3bipx 27” (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-acer-nitro-qg270-s3bipx-27”-8410200/p",
    "targetPrice": 940,
    "category": "monitores",
    "price": 1049,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37737382/image-83ddf92e6b03411fadaf418565e008ce.jpg?v=639252465621530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Hq Ultra 32\" Curvo 1ms, 180hz, Quad Hd (qhd) - 2560x1440, Amd Freesync, Hdmi, Dp, Hq32c180 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-gamer-hq-ultra-32-curvo-1ms-180hz-quad-hd-qhd-2560x1440-amd-freesync-hdmi-dp-hq32c180-mp957826490/p",
    "targetPrice": 980,
    "category": "monitores",
    "price": 1099,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214767579/image-0.jpg?v=639148074190600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Samsung S24D332H 24” LED Full HD (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-samsung-s24d332h-24”-led-full-hd-8430105/p",
    "targetPrice": 920,
    "category": "monitores",
    "price": 1029.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37892210/image-aaf15e56795941d3a45178590dee390e.jpg?v=639293078405370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor 27\" Gamer Samsung Odyssey G5 Tela Curva VA 165Hz QHD (2560 X 1440) 1ms HDR10 FreeSync LS27CG552ELMZD (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-27-gamer-samsung-odyssey-g5-tela-curva-va-165hz-qhd-2560-x-1440-1ms-hdr10-freesync-ls27cg552-mp958253467/p",
    "targetPrice": 1110,
    "category": "monitores",
    "price": 1242,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216950965/image-0.jpg?v=639257874244230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Cooler Master GM27-CF 27” LCD Curvo (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-cooler-master-gm27-cf-27”-lcd-curvo-8297693/p",
    "targetPrice": 2760,
    "category": "monitores",
    "price": 3069.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988527/image-155be33e01424b23a78e9d452c7acb33.jpg?v=638993440425200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Hq Ultra 24 Ips 200Hz, 1ms, Full Hd, Freesync, Hdmi + Displayport, Frameless Hq24ip200 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-gamer-hq-ultra-24-ips-200hz-1ms-full-hd-freesync-hdmi-displayport-frameless-hq24ip200-mp957824246/p",
    "targetPrice": 620,
    "category": "monitores",
    "price": 699,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214755412/image-0.jpg?v=639147174269370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer 200Hz 1ms Full HD Legacy S25F20 24,5\" HDMI DisplayPort FreeSync e G-Sync (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-200hz-1ms-full-hd-legacy-s25f20-245--hdmi-displayport-freesync-e-g-sync-8297702/p",
    "targetPrice": 620,
    "category": "monitores",
    "price": 699,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988621/image-70e2201c6ac3499aac2f4ecad80eafde.jpg?v=638993440467370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor 21.5\" AOC Gamer 22B30HM23 Full HD Painel VA 120Hz 1ms HDR Mode Adaptive-Sync (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-21-5-aoc-gamer-22b30hm23-full-hd-painel-va-120hz-1ms-hdr-mode-adaptive-sync-mp958250687/p",
    "targetPrice": 470,
    "category": "monitores",
    "price": 524,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216939310/image-0.jpg?v=639256182243370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer LG 24G411A-B 24” Full HD Preto UltraGear G (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-lg-24g411a-b-24”-full-hd-preto-ultragear-g-8375117/p",
    "targetPrice": 610,
    "category": "monitores",
    "price": 679,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37447377/image-36ba17dfd1894aada8c271e1e874c9f8.jpg?v=639130928374230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer 27\" 1ms, 100hz, Ips, Amd Freesync, Full Hd, Hdmi, Dp, Frameless Hq Premium Hq27ip10 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-gamer-27-1ms-100hz-ips-amd-freesync-full-hd-hdmi-dp-frameless-hq-premium-hq27ip10-mp952212347/p",
    "targetPrice": 630,
    "category": "monitores",
    "price": 709,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/193683615/image-0.jpg?v=638870814202300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer Acer Nitro Series KG273 G0bi 27\" Full HD 120Hz IPS 1ms HDMI UM.HX3AA.005 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-acer-nitro-series-kg273-g0bi-27--full-hd-120hz-ips-1ms-hdmi-um-hx3aa-005-8297682/p",
    "targetPrice": 870,
    "category": "monitores",
    "price": 969,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988374/image-197481de21bc4061abf1ea0d516f4d56.jpg?v=638993440368330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer HQ 34\" Preto Curvo 1ms, 180Hz, Ultrawide (QHD) - 3440x1440 AMD FreeSync, HDMI, DP HQ34C180 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-gamer-hq-34-preto-curvo-1ms-180hz-ultrawide-qhd-3440x1440-amd-freesync-hdmi-dp-hq34c180-mp958575325/p",
    "targetPrice": 1240,
    "category": "monitores",
    "price": 1379,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218138294/image-0.jpg?v=639287256314500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor Gamer TCL 25G64 25\" Full HD Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/monitor-gamer-tcl-25g64-25--full-hd-preto-8407463/p",
    "targetPrice": 1070,
    "category": "monitores",
    "price": 1199,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37713933/image-ec6759ec01e34c9294be1362d2c678c5.jpg?v=639239483021330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Monitor 32\" Gamer Samsung Odyssey G5 Tela Curva VA 165Hz QHD (2560 X 1440) 1ms HDR10 FreeSync LS32CG552ELMZD (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/monitor-32-gamer-samsung-odyssey-g5-tela-curva-va-165hz-qhd-2560-x-1440-1ms-hdr10-freesync-ls32cg552-mp958253501/p",
    "targetPrice": 1260,
    "category": "monitores",
    "price": 1408,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216951378/image-0.jpg?v=639257874527830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Escrivaninha Para Notebook Kappesberg S970 Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/escrivaninha-para-notebook-kappesberg-s970-branco-13180493/p",
    "targetPrice": 610,
    "category": "informatica",
    "price": 682.98,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/7511032/13180493_1_xlarge.jpg?v=638751760286670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Asus Vivobook 15 X1504VA Intel Core i5 13ª Geração 8GB RAM 512GB SSD Tela 15,6\" Windows 11 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-asus-vivobook-15-x1504va-intel-core-i5-13-geracao-8gb-ram-512gb-ssd-tela-156-windows-11-3902129/p",
    "targetPrice": 3950,
    "category": "informatica",
    "price": 4399,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/192367372/3902129_1.jpg?v=638835363001670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Mesa Notebook Escritório Office-Politorno Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mesa-notebook-escritorio-office-politorno-branco-7504394041/p",
    "targetPrice": 360,
    "category": "informatica",
    "price": 405.98,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/21122723/7504394041_1_xlarge.jpg?v=638755121675970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Asus Vivobook 15 X1504VA Intel Core i5 13ª Geração 8GB RAM 256GB SSD Tela 15,6\" Windows 11 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-asus-vivobook-15-x1504va-intel-core-i5-13-geracao-8gb-ram-256gb-ssd-tela-156-windows-11-3902145/p",
    "targetPrice": 3590,
    "category": "informatica",
    "price": 3999.98,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/192367390/3902145_1.jpg?v=638835363732070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Escrivaninha Para Notebook Kappesberg S970 Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/escrivaninha-para-notebook-kappesberg-s970-branco-34446159/p",
    "targetPrice": 610,
    "category": "informatica",
    "price": 682.98,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/24910389/34446159_1_xlarge.jpg?v=638755432196500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Caixa De Som Mini Alto-falante Para Notebook Kp-600 - Panami (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/caixa-de-som-mini-alto-falante-para-notebook-kp-600-panami-mp957920827/p",
    "targetPrice": 40,
    "category": "informatica",
    "price": 49.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215145388/image-0.jpg?v=639164814395600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Escrivaninha Para Notebook Kappesberg S970 Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/escrivaninha-para-notebook-kappesberg-s970-branco-56172058/p",
    "targetPrice": 610,
    "category": "informatica",
    "price": 682.98,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/12785132/56172058_1_xlarge.jpg?v=638754334312170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Ultra UB365 Intel Pentium Gold 6500Y 4GB RAM 128GB eMMC Tela 15,6\" Full HD Windows 11 Cinza (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-ultra-ub365-intel-pentium-gold-6500y-4gb-ram-128gb-emmc-tela-156-full-hd-windows-11-cinza-4396634/p",
    "targetPrice": 2060,
    "category": "informatica",
    "price": 2299,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214279270/4396634_1.jpg?v=639129980176370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Escrivaninha para Notebook com Armário S970 Kappesberg Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/escrivaninha-para-notebook-com-armario-s970-kappesberg-branco-111971651/p",
    "targetPrice": 610,
    "category": "informatica",
    "price": 682.98,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/22210670/111971651_1_xlarge.jpg?v=638755212137230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Lenovo IdeaPad Slim 3Intel Core I5 8GB RAM 512GB Windows 11 Home (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-lenovo-ideapad-slim-3intel-core-i5-8gb-ram-512gb-windows-11-home-3913864/p",
    "targetPrice": 4670,
    "category": "informatica",
    "price": 5199,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/199511397/3913864_1.jpg?v=638918152913700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Mesa para Notebook Artany Itália MDP Branco Fosco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mesa-para-notebook-italia-branca-633701173/p",
    "targetPrice": 380,
    "category": "informatica",
    "price": 430.33,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/17011751/633701173_1_xlarge.jpg?v=638754730302400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Lenovo IdeaPad Slim 3i Intel Core i7-13620H 8GB RAM 512GB SSD Tela 15,3\" WUXGA Windows 11 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-lenovo-ideapad-slim-3i-intel-core-i713620h-8gb-ram-512gb-ssd-tela-153-wuxga-windows-11-3965600/p",
    "targetPrice": 5300,
    "category": "informatica",
    "price": 5899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/206527143/01_IdeaPad_Slim_3i_15_3_10_Luna_grey_yesIMRNA_Front_view-RMS-3965600.jpg?v=638983987388670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Mochila Executiva para Notebook 17'' Clio Style Preta (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mochila-executiva-preta-clio-style-7503165120/p",
    "targetPrice": 160,
    "category": "informatica",
    "price": 179.99,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/567643/7503165127_1SZ.jpg?v=638750842189870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Lenovo IdeaPad Slim 3 Intel Core 3 100U 8GB RAM 256GB SSD Tela 15,3\" WUXGA Windows 11 Cinza (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-lenovo-ideapad-slim-3-intel-core-3-100u-8gb-ram-256gb-ssd-tela-153-wuxga-windows-11-cinza-4393333/p",
    "targetPrice": 4040,
    "category": "informatica",
    "price": 4499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214729818/4393333_1.jpg?v=639143751227200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Mesa Para Computador Notebook Matrix Branco - Artely (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mesa-para-computador-notebook-matrix-branco-artely-31148762/p",
    "targetPrice": 290,
    "category": "informatica",
    "price": 329.96,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/9176487/31148762_1_xlarge.jpg?v=638752467788300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Notebook Positivo Vision C4 C4128A Intel Celeron 4GB RAM 128GB Tela 14,1\" Windows 11 Cinza (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/notebook-positivo-vision-c4-c4128a-intel-celeron-4gb-ram-128gb-tela-141-windows-11-cinza-3165973/p",
    "targetPrice": 1970,
    "category": "informatica",
    "price": 2199,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/127982754/3165973_1.jpg?v=638278794474970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Palit GeForce GTX 1650 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-palit-geforce-gtx-1650-8297435/p",
    "targetPrice": 2790,
    "category": "pc-gamer",
    "price": 3102.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984650/image-ed39e0fd95e249149e011b1d6527e104.jpg?v=638993393331200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Neo 13 Pol Índigo A18 Pro 6 Core Cpu 5 Core Gpu 8gb Memoria 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-neo-13-pol-indigo-a18-pro-6-core-cpu-5-core-gpu-8gb-memoria-256gb-ssd-mp957890200/p",
    "targetPrice": 5840,
    "category": "pc-gamer",
    "price": 6499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010621/image-0.jpg?v=639253374319500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Power Color Radeon RX 580 8GB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-power-color-radeon-rx-580-8gb-8297419/p",
    "targetPrice": 3840,
    "category": "pc-gamer",
    "price": 4274.88,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984493/image-7e6dad32366e43c19ef5bde8bdb6f638.jpg?v=638993393250600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Air M5 (2026) 13.6 Polegadas Midnight 10 Core Cpu 8 Core Gpu 16gb Ram 512gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-air-m5-2026-136-polegadas-midnight-10-core-cpu-8-core-gpu-16gb-ram-512gb-ssd-mp957890198/p",
    "targetPrice": 8900,
    "category": "pc-gamer",
    "price": 9899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010624/image-0.jpg?v=639253374231670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Palit GeForce RTX 3060 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-palit-geforce-rtx-3060-8297421/p",
    "targetPrice": 7650,
    "category": "pc-gamer",
    "price": 8502.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984518/image-cc13301951ce4083a119080d23a1900d.jpg?v=638993393269600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Neo 13 Pol Blush A18 Pro 6 Core Cpu 5 Core Gpu 8gb Memoria 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-neo-13-pol-blush-a18-pro-6-core-cpu-5-core-gpu-8gb-memoria-256gb-ssd-mp957890195/p",
    "targetPrice": 5840,
    "category": "pc-gamer",
    "price": 6499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010555/image-0.jpg?v=639253374300800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Asus GeForce RTX 3080 10GB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-asus-geforce-rtx-3080-10gb-8297430/p",
    "targetPrice": 19470,
    "category": "pc-gamer",
    "price": 21637.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984606/image-16c477d64f2546e3b4ccdcc7a12eefaf.jpg?v=638993393311300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Neo 13 Pol Prata A18 Pro 6 Core Cpu 5 Core Gpu 8gb Memoria 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-neo-13-pol-prata-a18-pro-6-core-cpu-5-core-gpu-8gb-memoria-256gb-ssd-mp957890204/p",
    "targetPrice": 5890,
    "category": "pc-gamer",
    "price": 6549,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010638/image-0.jpg?v=639253374309900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Afox NVIDIA Geforce GT740 4GB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-afox-nvidia-geforce-gt740-4gb-8297524/p",
    "targetPrice": 690,
    "category": "pc-gamer",
    "price": 773.02,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36986355/image-2d26c03b0032465fa9a5a5ef42d9726a.jpg?v=638993429567600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Air M5 (2026) 13.6 Polegadas Silver 10 Core Cpu 8 Core Gpu 16gb Ram 512gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-air-m5-2026-136-polegadas-silver-10-core-cpu-8-core-gpu-16gb-ram-512gb-ssd-mp957890196/p",
    "targetPrice": 8900,
    "category": "pc-gamer",
    "price": 9899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010554/image-0.jpg?v=639253374331570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Palit GeForce GTX 1050 Ti (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-palit-geforce-gtx-1050-ti-8297436/p",
    "targetPrice": 1250,
    "category": "pc-gamer",
    "price": 1398.89,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984659/image-d24bfefdb4134320a82d50ecd12532cc.jpg?v=638993393346630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Neo 13 Pol Amarelo Cítrico A18 Pro 6 Core Cpu 5 Core Gpu 8gb Memoria 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-neo-13-pol-amarelo-citrico-a18-pro-6-core-cpu-5-core-gpu-8gb-memoria-256gb-ssd-mp957890202/p",
    "targetPrice": 5840,
    "category": "pc-gamer",
    "price": 6499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010587/image-0.jpg?v=639226597744000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Galax GeForce GTX 1050 TI 4GB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-galax-geforce-gtx-1050-ti-4gb-8297429/p",
    "targetPrice": 1220,
    "category": "pc-gamer",
    "price": 1364,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984593/image-3138c8335fbd452ca154a5e732981878.jpg?v=638993393304330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Macbook Air M5 (2026) 13.6 Polegadas Azul 10 Core Cpu 8 Core Gpu 16gb Ram 512gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/macbook-air-m5-2026-136-polegadas-azul-10-core-cpu-8-core-gpu-16gb-ram-512gb-ssd-mp957890199/p",
    "targetPrice": 8900,
    "category": "pc-gamer",
    "price": 9899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215010613/image-0.jpg?v=639253374226770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Vídeo Power Color Radeon RX 580 8GB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-video-power-color-radeon-rx-580-8gb-8297420/p",
    "targetPrice": 3580,
    "category": "pc-gamer",
    "price": 3985,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36984505/image-a7ad1888de3a4a27b796828e41353206.jpg?v=638993393268030000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Cooler Fan Led Rgb 12v Ventoinha Para Gabinete E Cpu Gamer 120mm / 12cm De 1500 Rpm, Conector 3 Pinos + 4 Pinos Molex (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/cooler-fan-led-rgb-12v-ventoinha-para-gabinete-e-cpu-gamer-120mm-12cm-de-1500-rpm-conector-3-pinos-4-mp952865160/p",
    "targetPrice": 20,
    "category": "pc-gamer",
    "price": 33,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198096820/image-0.jpg?v=638911100093000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Usado: Apple MacBook Pro M1 2021 16\" 10core 512GB SSD 16GB RAM Cinza Espacial Bom - Trocafone (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/usado-apple-macbook-pro-m1-2021-16-10core-512gb-ssd-16gb-ram-cinza-espacial-bom-trocafone-w17c780e02030176/p",
    "targetPrice": 6120,
    "category": "armazenamento",
    "price": 6809,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37470696/Usado--Apple-MacBook-Pro-M1-2021-16--10core-512GB-SSD-16GB-RAM-Cinza-Espacial-Bom---Trocafone.jpg?v=639137598925900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple Macbook Neo 13 Pol A18 - 8gb Ram - 512gb Ssd Com Touch Id (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/apple-macbook-neo-13-pol-a18-8gb-ram-512gb-ssd-com-touch-id-mp958089546/p",
    "targetPrice": 6830,
    "category": "armazenamento",
    "price": 7590,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216296024/image-0.jpg?v=639265590365270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Pc Gamer 3green Intel I5 10400f 32GB GTX 1660 SSD 1TB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/pc-gamer-3green-intel-i5-10400f-32gb-gtx-1660-ssd-1tb-1758u64020j78c90/p",
    "targetPrice": 6270,
    "category": "armazenamento",
    "price": 6969.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37376952/Pc-Gamer-3green-Intel-I5-10400f-32GB-GTX-1660-SSD-1TB.jpg?v=639102276328130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple Macbook Neo 13 Pol A18 - 8gb Ram - 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/apple-macbook-neo-13-pol-a18-8gb-ram-256gb-ssd-mp958089538/p",
    "targetPrice": 5930,
    "category": "armazenamento",
    "price": 6590,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216270888/image-0.jpg?v=639265590366200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "SSD 480GB Western Digital SATA 3.0 2,5” (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/ssd-480gb-western-digital-sata-3-0-25”-8408373/p",
    "targetPrice": 440,
    "category": "armazenamento",
    "price": 497.09,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37721417/image-81838dec5a81414880fe6dbf851173ff.jpg?v=639241212860330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple Macbook Neo 13 Pol A18 - 8gb Ram - 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/apple-macbook-neo-13-pol-a18-8gb-ram-256gb-ssd-mp958089530/p",
    "targetPrice": 5930,
    "category": "armazenamento",
    "price": 6590,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216270958/image-0.jpg?v=639265590309400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "SSD 2.5 Pol 512GB SATA III 6.0Gb/s Hikvision - HKM512S21A (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/ssd-2-5-pol-512gb-sata-iii-6-0gb-s-hikvision-hkm512s21a-178p817414l4c810/p",
    "targetPrice": 840,
    "category": "armazenamento",
    "price": 939.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37711572/SSD-25-Pol-512GB-SATA-III-60Gb-s-Hikvision---HKM512S21A.jpg?v=639238603231570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple Macbook Neo 13 Pol A18 - 8gb Ram - 256gb Ssd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/apple-macbook-neo-13-pol-a18-8gb-ram-256gb-ssd-mp958089516/p",
    "targetPrice": 5930,
    "category": "armazenamento",
    "price": 6590,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216296023/image-0.jpg?v=639265590395470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "SSD 240GB Afox SATA 2,5” Leitura até 548MB/s (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/ssd-240gb-afox-sata-25”-leitura-ate-548mb-s-8297515/p",
    "targetPrice": 180,
    "category": "armazenamento",
    "price": 206.71,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36986290/image-3f2dd35524b9448abc7c7d528ed0a289.jpg?v=638993429119330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Console Xbox Series X Galaxy Black Special Edition 2TB SSD - Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/console-xbox-series-x-galaxy-black-special-edition-2tb-ssd-preto-mp958407953/p",
    "targetPrice": 10790,
    "category": "armazenamento",
    "price": 11999.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217547064/image-0.jpg?v=639282030183300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "HD Interno 1TB Western Digital SATA3 3,5” (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/hd-interno-1tb-western-digital-sata3-35”-8411182/p",
    "targetPrice": 300,
    "category": "armazenamento",
    "price": 340.69,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37744327/image-102ec8b11b0d4733be474c8544114374.jpg?v=639258487893600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Console Microsoft Xbox Series S 512GB Branco SSD (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/console-microsoft-xbox-series-s-512gb-branco-ssd-mp920179015/p",
    "targetPrice": 6300,
    "category": "armazenamento",
    "price": 7000,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/83932908/3bb8ce2c7e8349fd9fc6525d8d2a391b.jpg?v=638025934686800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "HD Externo 1TB Seagate STEA1000400 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/hd-externo-1tb-seagate-stea1000400-8410206/p",
    "targetPrice": 440,
    "category": "armazenamento",
    "price": 499.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37737467/image-ebac5decbb524754afcc0e149e9aa079.jpg?v=639252465650170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Ssd Nvme Kingston Nv3 1tb, Pcie 4.0 X4, M.2 2280, Leitura 6000 Mb/s, Gravação 4000 Mb/s - Snv3s/1000g (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/ssd-nvme-kingston-nv3-1tb-pcie-4-0-x4-m-2-2280-leitura-6000-mb-s-gravacao-4000-mb-s-snv3s-1000g-mp957392842/p",
    "targetPrice": 1420,
    "category": "armazenamento",
    "price": 1579.85,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213122254/image-0.jpg?v=639076182438300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple iPad Pro 11\" M4, Wi-Fi, 1T - Preto-espacial (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/apple-ipad-pro-11-m4-wi-fi-1t-preto-espacial-1e747fq246033724/p",
    "targetPrice": 13900,
    "category": "armazenamento",
    "price": 15454.8,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37552427/Apple-iPad-Pro-11--M4-Wi-Fi-1T---Preto-espacial.jpg?v=639177260210630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Ssd M.2 Kingston Nvme 1.000gb / 1tb (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/ssd-m2-kingston-nvme-1000gb-1tb-mp937609654/p",
    "targetPrice": 1380,
    "category": "armazenamento",
    "price": 1542,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/167651457/5f5c2b0e557f4a199c84aca521493f11.jpg?v=638586213069370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Desktop Lenovo ThinkCentre M75s Gen 5 AMD Ryzen 5 PRO 8500G 16GB 512GB SSD Windows 11 Pro - 13DY0002BO Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/desktop-lenovo-thinkcentre-m75s-gen-5-amd-ryzen-5-pro-8500g-16gb-512gb-ssd-windows-11-pro-13dy0002bo-preto-1r773e16175v9466/p",
    "targetPrice": 5750,
    "category": "processadores",
    "price": 6399,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37346782/Desktop-Lenovo-ThinkCentre-M75s-Gen-5-AMD-Ryzen-5-PRO-8500G-16GB-512GB-SSD-Windows-11-Pro---13DY0002BO-Preto.jpg?v=639094365755700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Apple Macbook Air 13 Polegadas Processador M5 - 16gb Ram - 512gb Ssd - Azul - Modelo 2026 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/apple-macbook-air-13-polegadas-processador-m5-16gb-ram-512gb-ssd-azul-modelo-2026-mp957514657/p",
    "targetPrice": 9890,
    "category": "processadores",
    "price": 10990,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213564531/image-0.jpg?v=639265590198100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Desktop Lenovo ThinkCentre M75s Gen 5 AMD Ryzen 5 PRO 8500G 8GB 256GB SSD Windows 11 - 13DY0006BO Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/desktop-lenovo-thinkcentre-m75s-gen-5-amd-ryzen-5-pro-8500g-8gb-256gb-ssd-windows-11-13dy0006bo-preto-17z7316d33r45668/p",
    "targetPrice": 4040,
    "category": "processadores",
    "price": 4499,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37343443/Desktop-Lenovo-ThinkCentre-M75s-Gen-5-AMD-Ryzen-5-PRO-8500G-8GB-256GB-SSD-Windows-11---13DY0006BO-Preto.jpg?v=639094327271530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Ryzen 5 Pro 4650g 6 Núcleos 12 Threads 3.7ghz Com Gráficos Integrados Amd (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-ryzen-5-pro-4650g-6-nucleos-12-threads-3-7ghz-com-graficos-integrados-amd-mp957863285/p",
    "targetPrice": 1110,
    "category": "processadores",
    "price": 1236.24,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214907432/image-0.jpg?v=639149268603700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Intel Celeron G5920 3.50GHz 2MB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/processador-intel-celeron-g5920-3-50ghz-2mb-8297668/p",
    "targetPrice": 400,
    "category": "processadores",
    "price": 446.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988165/image-cc90bbeab83d44cc99e44f87ad6c4fa9.jpg?v=638993437963730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Amd Ryzen 5 5500, 3.6ghz (4.2ghz Max Turbo), Socket Am4, Cache 19mb, Ddr4, Sem Vídeo Integrado - 100-100000457box (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-amd-ryzen-5-5500-3-6ghz-4-2ghz-max-turbo-socket-am4-cache-19mb-ddr4-sem-video-integrado--mp957392838/p",
    "targetPrice": 740,
    "category": "processadores",
    "price": 832.05,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213122121/image-0.jpg?v=639076182378470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Pc Gamer amd Ryzen 5 5600G 6 Núcleos 4.40Ghz, Gráficos Radeon vega 7, 16GB DDR4, ssd 256GB, Fonte 500W, 3green Force - 3F-001 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/pc-gamer-amd-ryzen-5-5600g-6-nucleos-4-40ghz-graficos-radeon-vega-7-16gb-ddr4-ssd-256gb-fonte-500w-3green-force-3f-001-7466834512/p",
    "targetPrice": 2970,
    "category": "processadores",
    "price": 3309.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/19071990/7466834512_1_xlarge.jpg?v=638754918679000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador AMD Ryzen 5 8500G, 3.5GHz (5.0GHz Turbo), AM5, Cache 22MB, Vídeo Integrado Radeon 740M - 100-100000931BOX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-amd-ryzen-5-8500g-3-5ghz-5-0ghz-turbo-am5-cache-22mb-video-integrado-radeon-740m-100-100-mp957996092/p",
    "targetPrice": 1130,
    "category": "processadores",
    "price": 1257.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215804834/image-0.jpg?v=639190662249630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Pc Gamer amd Ryzen 5 5600G 6 Núcleos 4.40Ghz, Gráficos Radeon vega 7, 16GB DDR4, ssd 512GB, Fonte 500W, 3green Force - 3F-002 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/pc-gamer-amd-ryzen-5-5600g-6-nucleos-4-40ghz-graficos-radeon-vega-7-16gb-ddr4-ssd-512gb-fonte-500w-3green-force-3f-002-7466834612/p",
    "targetPrice": 3100,
    "category": "processadores",
    "price": 3449,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/14730926/7466834612_1_xlarge.jpg?v=638754535596900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Ryzen 5 7500F Gamer 6 Núcleos 12 Threads 3,7GHz AM5 Arquitetura Zen 4 AMD (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-ryzen-5-7500f-gamer-6-nucleos-12-threads-3-7ghz-am5-arquitetura-zen-4-amd-mp957818780/p",
    "targetPrice": 1340,
    "category": "processadores",
    "price": 1499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214738801/image-0.jpg?v=639144474278900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Desktop Lenovo ThinkCentre M75s Gen 5 AMD Ryzen 5 PRO 8500G 16GB 512GB SSD Windows 11 - 13DY0008BO Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/desktop-lenovo-thinkcentre-m75s-gen-5-amd-ryzen-5-pro-8500g-16gb-512gb-ssd-windows-11-13dy0008bo-preto-177j30y907034j95/p",
    "targetPrice": 4760,
    "category": "processadores",
    "price": 5299,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37346552/Desktop-Lenovo-ThinkCentre-M75s-Gen-5-AMD-Ryzen-5-PRO-8500G-16GB-512GB-SSD-Windows-11---13DY0008BO-Preto.jpg?v=639094365584230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Amd Ryzen 5 7600x 4.7ghz - 100100000593wofi (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-amd-ryzen-5-7600x-47ghz-100100000593wofi-mp934061270/p",
    "targetPrice": 2390,
    "category": "processadores",
    "price": 2659,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/122673864/a14929b316464ee4a1427d1e85d392a4.jpg?v=638241348791600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Desktop Lenovo ThinkCentre M75s Gen 5 AMD Ryzen 7 PRO 8700G 16GB 512GB SSD Windows 11 Pro - 13DY0005BO Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/desktop-lenovo-thinkcentre-m75s-gen-5-amd-ryzen-7-pro-8700g-16gb-512gb-ssd-windows-11-pro-13dy0005bo-preto-1k7s8835160w3765/p",
    "targetPrice": 5930,
    "category": "processadores",
    "price": 6599,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37715536/Desktop-Lenovo-ThinkCentre-M75s-Gen-5-AMD-Ryzen-7-PRO-8700G-16GB-512GB-SSD-Windows-11-Pro---13DY0005BO-Preto.jpg?v=639239665359800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador AMD Ryzen 5 5500 Socket AM4 3.6GHz 19MB (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-amd-ryzen-5-5500-socket-am4-3-6ghz-19mb-mp958249649/p",
    "targetPrice": 900,
    "category": "processadores",
    "price": 1005.87,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216936166/image-0.jpg?v=639254562328370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Desktop Lenovo ThinkCentre M75s Gen 5 AMD Ryzen 7 PRO 8700G 16GB 256GB SSD Windows 11 Home - 13DY0005BO Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/desktop-lenovo-thinkcentre-m75s-gen-5-amd-ryzen-7-pro-8700g-16gb-256gb-ssd-windows-11-home-13dy0005bo-preto-177n9718db877712/p",
    "targetPrice": 5530,
    "category": "processadores",
    "price": 6149,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37508633/Desktop-Lenovo-ThinkCentre-M75s-Gen-5-AMD-Ryzen-7-PRO-8700G-16GB-256GB-SSD-Windows-11-Home---13DY0005BO-Preto.jpg?v=639154099396600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Processador Ryzen 5 8500G 3.5GHz 6 Núcleos 12 Threads Cache 22MB Soquete AM5 AMD (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/processador-ryzen-5-8500g-3-5ghz-6-nucleos-12-threads-cache-22mb-soquete-am5-amd-mp958414970/p",
    "targetPrice": 1970,
    "category": "processadores",
    "price": 2198,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217569524/image-0.jpg?v=639282223314130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Usado: Samsung Galaxy Tab Active 2 16GB Preto Muito Bom - Trocafone (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/usado-samsung-galaxy-tab-active-2-16gb-preto-muito-bom-trocafone-179623441845rcn2/p",
    "targetPrice": 740,
    "category": "audio",
    "price": 829,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37942019/Usado--Samsung-Galaxy-Tab-Active-2-16GB-Preto-Muito-Bom---Trocafone.jpg?v=639319840589730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Web Câmera Logitech Brio 100 - Video Chamada Em Full HD - Com Microfone - 960-001586 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/web-camera-logitech-brio-100-video-chamada-em-full-hd-com-microfone-960-001586-mp957998684/p",
    "targetPrice": 370,
    "category": "audio",
    "price": 413.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215918933/image-0.jpg?v=639192174617070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Usado: Samsung GALAXY TAB A 9.7 WI-FI 4G 16GB Branco Muito Bom - Trocafone (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/usado-samsung-galaxy-tab-a-9-7-wi-fi-4g-16gb-branco-muito-bom-trocafone-i1v7962344191k95/p",
    "targetPrice": 430,
    "category": "audio",
    "price": 479,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37941876/Usado--Samsung-GALAXY-TAB-A-97-WI-FI-4G-16GB-Branco-Muito-Bom---Trocafone.jpg?v=639319840531630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Web Cam C3tech Full Hd C/ Microfone Usb (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/web-cam-c3tech-full-hd-c-microfone-usb-mp955721237/p",
    "targetPrice": 150,
    "category": "audio",
    "price": 171.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216249828/image-0.jpg?v=639213672271070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Headset Gamer Warrior Rama PH299 para PC (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/headset-gamer-warrior-rama-ph299-para-pc-8297642/p",
    "targetPrice": 40,
    "category": "audio",
    "price": 49.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36987833/image-acda3ff048914c1798780d6896611af5.jpg?v=639317276239070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone Para Jogos MDM Com Fio Com Microfone Integrado PS4 E PS5 Branco (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-para-jogos-mdm-com-fio-com-microfone-integrado-ps4-e-ps5-branco-mp958023839/p",
    "targetPrice": 140,
    "category": "audio",
    "price": 164.05,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216017473/image-0.jpg?v=639202621842630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Headset Gamer JBL Quantum 120 Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fone-de-ouvido-headset-gamer-jbl-quantum-120-preto-17v893nt87509858/p",
    "targetPrice": 220,
    "category": "audio",
    "price": 249,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37727378/Fone-de-Ouvido-Headset-Gamer-JBL-Quantum-120-Preto.jpg?v=639319013921900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Headphone HB200 Bluetooth Pulse PH430 Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-de-ouvido-headphone-hb200-bluetooth-pulse-ph430-preto-3525694/p",
    "targetPrice": 80,
    "category": "audio",
    "price": 99.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215196675/3525694_1.jpg?v=639172155965770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Caixa de Som Philco Extreme Ex Bass 650W PCX6700 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/caixa-de-som-philco-extreme-ex-bass-650w-pcx6700-179z4b867y324384/p",
    "targetPrice": 710,
    "category": "audio",
    "price": 799.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37920512/Bivolt.jpg?v=639313800084970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone De Ouvido Bluetooth In-ear Kd-7101 Cor Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-de-ouvido-bluetooth-in-ear-kd-7101-cor-preto-mp952336890/p",
    "targetPrice": 70,
    "category": "audio",
    "price": 78.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/194177473/image-0.jpg?v=638894250202870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Headset Gamer JBL Quantum 650 Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fone-de-ouvido-headset-gamer-jbl-quantum-650-branco-r17870g6281804c7/p",
    "targetPrice": 710,
    "category": "audio",
    "price": 799,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37693163/Fone-de-Ouvido-Headset-Gamer-JBL-Quantum-650-Branco.jpg?v=639226675779670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Bluetooth TWS WB300 Pulse PH436 - Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-de-ouvido-bluetooth-tws-wb300-pulse-ph436-preto-3977978/p",
    "targetPrice": 110,
    "category": "audio",
    "price": 129.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215196837/3977978_1.jpg?v=639172158655630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Headphone Bluetooth HB100 Preto Pulse - PH444 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/headphone-bluetooth-hb100-preto-pulse---ph444/p",
    "targetPrice": 90,
    "category": "audio",
    "price": 109.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37553819/HEADPHONEBLUETOOTHPULSEHB100PRETO.jpg?v=639180000216470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Bluetooth Sem Fio Moto Buds 2 com Cancelamento de Ruído Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-de-ouvido-bluetooth-sem-fio-moto-buds-2-com-cancelamento-de-ruido-preto-6016251/p",
    "targetPrice": 350,
    "category": "audio",
    "price": 399,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218203708/6016251_1.jpg?v=639298256743870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Bluetooth JBL Endurance Zone (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fone-de-ouvido-bluetooth-jbl-endurance-zone-1h788232o9888x23/p",
    "targetPrice": 620,
    "category": "audio",
    "price": 699,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37794547/Fone-de-Ouvido-Bluetooth-JBL-Endurance-Zone.jpg?v=639275790672470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fone de Ouvido Bluetooth Samsung Galaxy Buds Core TWS com Cancelamento de Ruído (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fone-de-ouvido-bluetooth-samsung-galaxy-buds-core-tws-com-cancelamento-de-ruido-4023684/p",
    "targetPrice": 260,
    "category": "audio",
    "price": 299.98,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/205575183/4023684..png?v=638968972292100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Câmera de Segurança Wi-Fi TP-Link Full HD Interna Tapo C100 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/camera-de-seguranca-wi-fi-tp-link-full-hd-interna-tapo-c100-8408388/p",
    "targetPrice": 130,
    "category": "casa-inteligente",
    "price": 154.44,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37721580/image-7bbb9ef56dcc4908ad636401f745e4a9.jpg?v=639241230796830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot 5ª Geração Smart Speaker Com Alexa Hub Zigbee Sensor Temperatura Wi-fi Dual Band Bluetooth Bivolt - Azul (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-hub-zigbee-sensor-temperatura-wi-fi-dual-band-bluetooth--mp958088565/p",
    "targetPrice": 520,
    "category": "casa-inteligente",
    "price": 579.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216264454/image-0.jpg?v=639213860155470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Câmera de Segurança Wi-Fi ELG SHCF602 Full HD Full Color IP65 12V (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/camera-inteligente-wi-fi-elg-full-hd-full-color-shcf602-8382725/p",
    "targetPrice": 120,
    "category": "casa-inteligente",
    "price": 143.33,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37504658/image-ce580cc1dfcd4a689539da59dd0d48d4.jpg?v=639148974383730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot (5ª Geração) Smart Speaker Com Alexa Amazon Azul (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-amazon-azul-mp951047051/p",
    "targetPrice": 530,
    "category": "casa-inteligente",
    "price": 599,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/186422565/image-0.jpg?v=639264658440270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Câmera de Segurança Wi-Fi TP-Link Full HD Interna Tapo C200 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/camera-de-seguranca-wi-fi-tp-link-full-hd-interna-tapo-c200-8408154/p",
    "targetPrice": 190,
    "category": "casa-inteligente",
    "price": 221.11,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37719312/image-57b23f606c444ec48ab6dd0e73707781.jpg?v=639240414945100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot 5ª Geração Smart Speaker Com Alexa Hub Zigbee Sensor Temperatura Wi-fi Dual Band Bluetooth Bivolt - Azul (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-hub-zigbee-sensor-temperatura-wi-fi-dual-band-bluetooth--mp958088625/p",
    "targetPrice": 500,
    "category": "casa-inteligente",
    "price": 559.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216266821/image-0.jpg?v=639213861476630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart Speaker Bluetooth Amazon Echo Dot 5ª Geração Alexa Azul (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/echo-dot-5ª-geracao-smart-speaker-com-alexa-8387650/p",
    "targetPrice": 380,
    "category": "casa-inteligente",
    "price": 432.22,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37549558/image-5a446cdc1db8479d84897a8b661ba279.jpg?v=639172971620870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot 5ª Geração Smart Speaker Com Alexa Hub Zigbee Sensor Temperatura Wi-fi Dual Band Bluetooth Bivolt Branco (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-hub-zigbee-sensor-temperatura-wi-fi-dual-band-bluetooth--mp958088378/p",
    "targetPrice": 500,
    "category": "casa-inteligente",
    "price": 559.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216264392/image-0.jpg?v=639213860117000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Amazon Echo Dot Max smart speaker com Alexa - Som envolvente e hub de casa inteligente integrado - Com acesso Alexa+ (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/amazon-echo-dot-max-smart-speaker-com-alexa---som-envolvente-e-hub-de-casa-inteligente-integrado---com-acesso-alexa--8407481/p",
    "targetPrice": 630,
    "category": "casa-inteligente",
    "price": 710,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37714124/image-18b012de708b43028da6cfdd8229c9ee.jpg?v=639239487526830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot (5ª Geração) Smart Speaker Com Alexa Amazon Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-amazon-preto-mp951047060/p",
    "targetPrice": 530,
    "category": "casa-inteligente",
    "price": 599,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/186422275/image-0.jpg?v=639264659968730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart Speaker Alexa Amazon Echo Dot 5ª Geração Bluetooth Wi-Fi Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/echo-dot-5ª-geracao-smart-speaker-com-alexa-8387646/p",
    "targetPrice": 380,
    "category": "casa-inteligente",
    "price": 432.22,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37549525/image-80a90e8b2f8c40198db1ffff567e3303.jpg?v=639172971607300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot (5ª Geração) Smart Speaker Com Alexa Amazon Branco (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-smart-speaker-com-alexa-amazon-branco-mp951047035/p",
    "targetPrice": 530,
    "category": "casa-inteligente",
    "price": 599,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/186422282/image-0.jpg?v=639264657583370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Show 5 3ª Geração Smart Speaker com Alexa (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/echo-show-5-3ª-geracao-smart-speaker-8387628/p",
    "targetPrice": 620,
    "category": "casa-inteligente",
    "price": 698.86,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37549360/image-83f7e1f6fdf0421da4c351638b5ecb2e.jpg?v=639247471949200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot 5a Geração Com Alexa Smart Speaker Som Potente Cor Azul Marinho (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-5a-geracao-com-alexa-smart-speaker-som-potente-cor-azul-marinho-mp956749866/p",
    "targetPrice": 530,
    "category": "casa-inteligente",
    "price": 591.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/211180719/image-0.jpg?v=639058640567630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smart Speaker Bluetooth Amazon Echo Dot 5ª Geração Alexa Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/echo-dot-5ª-geracao-smart-speaker-com-alexa-8387649/p",
    "targetPrice": 380,
    "category": "casa-inteligente",
    "price": 432.22,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37549544/image-6e0fde4bb379415f9dcc4460a05124fb.jpg?v=639172971616370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Echo Dot 4ª Geração Smart Speaker Com Alexa Original Barato (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/echo-dot-4a-geracao-smart-speaker-com-alexa-original-barato-mp922282785/p",
    "targetPrice": 700,
    "category": "casa-inteligente",
    "price": 787.02,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/178660147/echo-dot-4a-geracao-smart-speaker-com-alexa-original-barato.jpg?v=638667570253730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Câmera Full HD para Nintendo Switch 2 NSAC07774401FGR (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/camera-full-hd-para-nintendo-switch-2-nsac07774401fgr-8408084/p",
    "targetPrice": 330,
    "category": "console",
    "price": 376.67,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37718744/image-3ed49ed4ae154c208438f6a9dfb34781.jpg?v=639240405611600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Console Playstation 5 Slim Edição Digital 825 Gb (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/console-playstation-5-slim-edicao-digital-825-gb-mp957894682/p",
    "targetPrice": 5660,
    "category": "console",
    "price": 6299,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215026915/image-0.jpg?v=639288114225200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Headset Gamer HyperX Xbox One (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/headset-gamer-hyperx-xbox-one-8297659/p",
    "targetPrice": 90,
    "category": "console",
    "price": 105.11,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988055/image-8e91bbd4ea264ff4ad7b730ee0fdc35a.jpg?v=638993437092300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Console PlayStation 5 Slim Disk - Pacote ASTRO BOT e Gran Turismo 7 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/console-playstation-5-slim-pacote-astro-bot-e-gran-turismo-7-controle-sem-fio-dualsense-sony-3998088/p",
    "targetPrice": 4680,
    "category": "console",
    "price": 5209.47,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/201583605/3998088_1.jpg?v=638935451757170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Console PlayStation 5 Slim Bundle Sony 1TB Branco com ASTRO BOT e Gran Turismo 7 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/console-playstation-5-1tb-–-astro-bot-e-gran-turismo-7-/p",
    "targetPrice": 4580,
    "category": "console",
    "price": 5099,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/36963748/Console-PlayStation-5-PS5-Slim-Disk-1TB-ASTRO-BOT-e-Gran-Turismo-7.jpg?v=638996031417900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo Gran Theft Auto VI - GTA 6 PlayStation 5 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/jogo-gran-theft-auto-vi-gta-6-playstation-5-4484509/p",
    "targetPrice": 400,
    "category": "console",
    "price": 449.91,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215437765/4484509_1.jpg?v=639180130813070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Controle Sem Fio PS5 Sony DualSense Midnight Black (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/controle-sem-fio-dualsense-midnight-black-playstation5-ps5-3296886532/p",
    "targetPrice": 440,
    "category": "console",
    "price": 499.99,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/478224/3296886541_1SZ.jpg?v=638847305973530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo Para Playstation Logitech - G29 Driving Force Racing Wheel For Playstation 5, Playstation 4 &amp; Playstation 3 - Black (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/jogo-para-playstation-logitech-g29-driving-force-racing-wheel-for-playstation-5-playstation-4-amp-p-mp931760503/p",
    "targetPrice": 3550,
    "category": "console",
    "price": 3945.36,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/96981619/0c3997848fd646578d8cf6a36c28c6d0.jpg?v=638096518636700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Controle Sem Fio PS5 Sony DualSense Gray Camouflage (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/controle-sem-fio-dualsensetm-gray-camouflage-6227010916/p",
    "targetPrice": 440,
    "category": "console",
    "price": 499.99,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/32171730/Novo-Projeto--5-.jpg?v=638957019357070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo Playstation Mission Impawsible Para Playstation 5 Com 50 Níveis Emocionantes E Trabalho (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/jogo-playstation-mission-impawsible-para-playstation-5-com-50-niveis-emocionantes-e-trabalho-mp958441324/p",
    "targetPrice": 630,
    "category": "console",
    "price": 703.89,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217668179/image-0.jpg?v=639282804142000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Controle Sem Fio DualSense PS5 Sony Branco (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/controle-sony-dualsense-playstation-5-ps5-1838060832/p",
    "targetPrice": 440,
    "category": "console",
    "price": 499.99,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/32178767/Novo-Projeto--9-.jpg?v=638957016543800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo De Playstation 5 Among Us Crewmate Edition (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/jogo-de-playstation-5-among-us-crewmate-edition-mp954421898/p",
    "targetPrice": 200,
    "category": "console",
    "price": 229.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/203937236/image-0.jpg?v=639105786131630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo PS5 The Last of Us Part II Remastered Sony Mídia Física (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/game-the-last-of-us-parte-ii-remastered-ps5-7477678339/p",
    "targetPrice": 150,
    "category": "console",
    "price": 169.9,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/32171735/7477678340_1SZ.jpg?v=638847290191900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo Para Playstation Watch Dogs: Legion Standard Edition - Playstation 4, Playstation 5 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/jogo-para-playstation-watch-dogs-legion-standard-edition-playstation-4-playstation-5-mp940832024/p",
    "targetPrice": 310,
    "category": "console",
    "price": 345.6,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/193094190/image-0.jpg?v=638852677620430000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Jogo Star Wars Outlaws PS5 Ubisoft Edição Padrão Mídia Física (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/game-star-wars-outlaws-ps5-7500898384/p",
    "targetPrice": 260,
    "category": "console",
    "price": 289.9,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/591134/7500898384_1_xlarge.jpg?v=639234542380670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Controle Sem Fio Dualsense CFI-ZCT1WX Playstation 5 Sony (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/controle-sem-fio-dualsense-cfi-zct1wx-playstation-5-sony-mp958610388/p",
    "targetPrice": 430,
    "category": "console",
    "price": 479,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218270226/image-0.jpg?v=639300930466730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A07 256GB 8GB RAM Câmera 50MP Tela 6.7\" Android Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smartphone-samsung-a07-256gb-preto-8gb-ram-tela-67--cam--dupla---selfie-8mp-8296864/p",
    "targetPrice": 1070,
    "category": "celulares",
    "price": 1199,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36977540/image-99ba8f38acc046989cc3ff5d683e901f.jpg?v=639129932423470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A17 4G 256GB Tela 6,7\" Super AMOLED Câmera Tripla 50MP Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a17-4g-256gb-tela-67-super-amoled-camera-tripla-50mp-preto-4020650/p",
    "targetPrice": 1340,
    "category": "celulares",
    "price": 1499,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/205588347/smartphone-samsung-galaxy-a17-lte-256gb-preto-1.jpg?v=638969122007400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A17 256GB 8GB RAM Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/smartphone-samsung-galaxy-a17-256gb-8gb-ram-preto-67--cam--tripla---selfie-13mp-8298172/p",
    "targetPrice": 1340,
    "category": "celulares",
    "price": 1499,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36998454/image-448dd53e5d2b40328b7f2acdea93619a.jpg?v=638993589500800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy S25 256Gb Prata Tela 6,2\" Câmera Selfie (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-s25-256gb-prata-tela-62-camera-selfie-3599515/p",
    "targetPrice": 3960,
    "category": "celulares",
    "price": 4401.2,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/183070252/smartphone-samsung-s25-5g-256gb-pta-sp-1.jpg?v=638737486960170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A17 256GB 8GB RAM Cinza Tela 6.7\" Super AMOLED IA Câmera 50MP NFC Android 15 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/celular-samsung-galaxy-a17-com-ia--256gb--8gb-ram--camera-de-50mp--tela-de-6-7---nfc--ip54--cinza/p",
    "targetPrice": 1340,
    "category": "celulares",
    "price": 1498.89,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36732500/SAMSUNGGALAXYA17256GBCINZA.jpg?v=638947782849300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A17 5G 256GB Tela 6,7\" Super AMOLED Câmera Tripla 50MP Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a17-5g-256gb-tela-67-super-amoled-camera-tripla-50mp-preto-3985857/p",
    "targetPrice": 1790,
    "category": "celulares",
    "price": 1999,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/205590159/398557139859204020707398585739858814020626..png?v=638969244060200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A17 256GB 8GB RAM Preto Tela 6.7\" Super AMOLED Câmera 50MP IA NFC IP54 Android 15 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/celular-samsung-galaxy-a17-com-ia--256gb--8gb-ram--camera-de-50mp--tela-de-6-7---nfc--ip54--preto/p",
    "targetPrice": 1340,
    "category": "celulares",
    "price": 1498.89,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36732522/SAMSUNGGALAXYA17256GBPRETO.jpg?v=638947783689000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy S26 FE 256GB (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-s26-256gb-6017010/p",
    "targetPrice": 4220,
    "category": "celulares",
    "price": 4699,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218419173/6017010_1.jpg?v=639319131281400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A17 128GB 4GB RAM Preto Tela 6.7\" Super AMOLED Câmera 50MP IA NFC IP54 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/celular-samsung-galaxy-a17-com-ia--128gb--4gb-ram--camera-de-50mp--tela-de-6-7---nfc--ip54--preto/p",
    "targetPrice": 1070,
    "category": "celulares",
    "price": 1199,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36712538/SAMSUNGGALAXYA17128GBPRETO.jpg?v=638947778715130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A08 128GB 4GB RAM Tela 6,7 Polegadas Câmera Dupla 50MP Azul Escuro (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a08-128gb-4gb-ram-tela-67-polegadas-camera-dupla-50mp-azul-escuro-6016987/p",
    "targetPrice": 980,
    "category": "celulares",
    "price": 1099,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218391149/6016987_1.jpg?v=639313767016130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A17 128GB 4GB RAM Cinza Tela 6.7\" Super AMOLED Câmera 50MP IA NFC IP54 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/celular-samsung-galaxy-a17-com-ia--128gb--4gb-ram--camera-de-50mp--tela-de-6-7---nfc--ip54--cinza/p",
    "targetPrice": 1070,
    "category": "celulares",
    "price": 1199,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36712527/SAMSUNGGALAXYA17128GBCINZA.jpg?v=638947777743800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A57 5G 128GB 8GB RAM Tela 6,7\" Super AMOLED Câmera Tripla 50MP Cinza (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a57-5g-128gb-8gb-ram-tela-67-super-amoled-camera-tripla-50mp-cinza-4376650/p",
    "targetPrice": 2150,
    "category": "celulares",
    "price": 2399,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214137992/4376650_1.jpg?v=639120241307000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A57 5G 256GB 8GB RAM Azul Escuro Tela 6.7\" Super AMOLED Câmera 50MP IP68 AI (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/samsung-galaxy-a57-5g-256gb-8gb-ram-camera-50mp-ip68-tela-super-amoled-6-7--recursos-ai-escuro/p",
    "targetPrice": 2410,
    "category": "celulares",
    "price": 2680.06,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37485600/SAMSUNGGALAXYA575G256GBAZULESCURO.jpg?v=639144624032570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A57 5G 256GB 8GB RAM Tela 6,7\" Super AMOLED Câmera Tripla 50MP Azul Escuro (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a57-5g-256gb-8gb-ram-tela-67-super-amoled-camera-tripla-50mp-azul-escuro-4376773/p",
    "targetPrice": 2600,
    "category": "celulares",
    "price": 2899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214138008/4376773_1.jpg?v=639120242397430000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Samsung Galaxy A17 5G 256GB 8GB RAM Preto Tela 6.7\" Super AMOLED Câmera 50MP IA Gemini NFC IP54 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/samsung-galaxy-a17-5g-256gb-8gb-ram-preto-tela-6-7--super-amoled-camera-50mp-ia-gemini-nfc-ip54/p",
    "targetPrice": 1790,
    "category": "celulares",
    "price": 1998.89,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35866332/A175G256GBPRETO.png?v=638948339723830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Smartphone Samsung Galaxy A07 4G 128GB Tela 6,7\" Câmera Dupla 50MP Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/smartphone-samsung-galaxy-a07-4g-128gb-tela-67-camera-dupla-50mp-preto-4020553/p",
    "targetPrice": 800,
    "category": "celulares",
    "price": 899,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/205589087/398558039877524020553398593839859974020596..png?v=638969140487030000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer Mecânico Royal Precision Warrior - TC311 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-mecanico-royal-precision-warrior-tc311-1784z920i2270q77/p",
    "targetPrice": 180,
    "category": "perifericos",
    "price": 209.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37647284/Teclado-Gamer-Mecanico-Royal-Precision-Warrior---TC311.jpg?v=639217039714500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Mecanico Gamer Dn201 Numpad Switch Blue Rgb Draxen (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-mecanico-gamer-dn201-numpad-switch-blue-rgb-draxen-mp921341224/p",
    "targetPrice": 170,
    "category": "perifericos",
    "price": 191,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/181239292/image-0.jpg?v=638689644351900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Semimecânico Gamer XZONE GTS-01 USB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-semimecanico-gamer-xzone-gts-01-usb-8298769/p",
    "targetPrice": 80,
    "category": "perifericos",
    "price": 97.73,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37005650/image-a0d1ca156f094eedad79aade59ae9f7f.jpg?v=638993602646000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Mecanico 60% Pcyes Kuromori Black Vulcan - Switch Blue - Led Rainbow - Ptkm60bl - Pcyes (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-mecanico-60-pcyes-kuromori-black-vulcan-switch-blue-led-rainbow-ptkm60bl-pcyes-mp958279592/p",
    "targetPrice": 140,
    "category": "perifericos",
    "price": 161.78,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217053822/image-0.jpg?v=639270756419070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer Mecânico Royal Cross Preto Warrior - TC312 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-mecanico-royal-cross-preto-warrior-tc312-17x849b226131v67/p",
    "targetPrice": 250,
    "category": "perifericos",
    "price": 279.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37649405/Teclado-Gamer-Mecanico-Royal-Cross-Preto-Warrior---TC312.jpg?v=639217040700470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Mecanico 75% Pcyes Arkeum - Black Vulcan - Switch Blue - Akbv75bbr - Pcyes (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-mecanico-75-pcyes-arkeum-black-vulcan-switch-blue-akbv75bbr-pcyes-mp958279571/p",
    "targetPrice": 170,
    "category": "perifericos",
    "price": 195.83,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217044362/image-0.jpg?v=639270006695200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer ELG Death Machine USB ABNT (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-elg-death-machine-usb-abnt-8298722/p",
    "targetPrice": 150,
    "category": "perifericos",
    "price": 176.36,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37005100/image-57c582cfc5b84861801fe8827615e225.jpg?v=638993600866670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Bright Mecanico Gamer Tank - Gtc560 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-bright-mecanico-gamer-tank-gtc560-mp933180377/p",
    "targetPrice": 200,
    "category": "perifericos",
    "price": 222.24,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/181201859/image-0.jpg?v=638688882500300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer USB Mars RGB (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-usb-mars-rgb-8297671/p",
    "targetPrice": 310,
    "category": "perifericos",
    "price": 345.36,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36988187/image-40ff8b16225a44a2be7eb72dbfd62975.jpg?v=638993438300100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer Semi-mecanico Chamativo Usb (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-gamer-semi-mecanico-chamativo-usb-mp934972309/p",
    "targetPrice": 250,
    "category": "perifericos",
    "price": 287.02,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/181197043/image-0.jpg?v=638688817457930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer Mecânico PC Warrior Royal Cross TKL Blue Switch ABNT2 RGB Preto TC312 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-mecanico-royal-cross-tkl-blue-switch-abnt2-rgb-preto-warrior-tc312-7512407413/p",
    "targetPrice": 270,
    "category": "perifericos",
    "price": 309.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/30044989/7512407414_1SZ.jpg?v=638792879589500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Mecanico Usb 2.0 Gamer Led Warrior - Multimidia (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-mecanico-usb-2-0-gamer-led-warrior-multimidia-mp936828230/p",
    "targetPrice": 360,
    "category": "perifericos",
    "price": 405,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198346784/image-0.jpg?v=638911469311770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Royal Precision Iluminação RGB PB Warrior - TC314 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-royal-precision-ilumina-o-rgb-pb-warrior-tc314-17901k114to66580/p",
    "targetPrice": 180,
    "category": "perifericos",
    "price": 209.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37742432/Teclado-Royal-Precision-Ilumina----o-RGB-PB-Warrior---TC314.jpg?v=639257665488730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Redragon K550rgb 1 Sp Yama Mecanico Esp (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-redragon-k550rgb-1-sp-yama-mecanico-esp-mp936018641/p",
    "targetPrice": 1450,
    "category": "perifericos",
    "price": 1620.5,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198346551/image-0.jpg?v=638961593731170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Gamer ELG Mechanical USB Preto ABNT (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/teclado-gamer-elg-mechanical-usb-abnt-8297222/p",
    "targetPrice": 340,
    "category": "perifericos",
    "price": 378.97,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36981861/image-bd1b5203ff4a4ff8aad25e2d0d499853.jpg?v=638993338469830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Teclado Mecanico Redragon K630 Dragonborn   Single Color   Brown Switch   Usa   Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/teclado-mecanico-redragon-k630-dragonborn--single-color--brown-switch--usa--preto-mp936022214/p",
    "targetPrice": 580,
    "category": "perifericos",
    "price": 651.5,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/171456161/25e5ef3efe1b47619ef3d59348b59722.jpg?v=638610654160000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte Shild 550W 80 Plus Bronze PFC AT Preta Multi - GM100 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-shild-550w-80-plus-bronze-pfc-at-preta-multi-gm100-178492a26j132z71/p",
    "targetPrice": 350,
    "category": "fontes",
    "price": 399.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37650145/Fonte-Shild-550W-80-Plus-Bronze-PFC-AT-Preta-Multi---GM100.jpg?v=639217041023570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gabinete Gamer M-atx Htlk6s23r6 C/ 06 Fans  S/ Fonte (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/gabinete-gamer-matx-htlk6s23r6-c-06-fans-s-fonte-mp936484393/p",
    "targetPrice": 530,
    "category": "fontes",
    "price": 595,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/170445348/a7d0267edd1049718131f7c1d2597045.jpg?v=638600542719930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte Shild 650W 80 Plus Bronze PFC Preta Multi - GM101 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-shild-650w-80-plus-bronze-pfc-preta-multi-gm101-1785dt3534375y26/p",
    "targetPrice": 450,
    "category": "fontes",
    "price": 509.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37626858/Fonte-Shild-650W-80-Plus-Bronze-PFC-Preta-Multi---GM101.jpg?v=639216248190870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gabinete Gamer Gs Lumine M-atx Sem Fonte Lkl06p Pixxo (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/gabinete-gamer-gs-lumine-m-atx-sem-fonte-lkl06p-pixxo-mp921409721/p",
    "targetPrice": 380,
    "category": "fontes",
    "price": 424.15,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/192336049/image-0.jpg?v=638833680130530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte Shild 750W 80 Plus Bronze PFC AT Preta Multi - GM102 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-shild-750w-80-plus-bronze-pfc-at-preta-multi-gm102-1p78rg5352820845/p",
    "targetPrice": 530,
    "category": "fontes",
    "price": 599.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37629724/Fonte-Shild-750W-80-Plus-Bronze-PFC-AT-Preta-Multi---GM102.jpg?v=639216249266900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gabinete Gamer Kalkan Hakon S/Fan S/Fonte Micro-ATX Vidro Temperado Duplo USB 3.0 Panorâmico Branco - Klk00081 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/gabinete-gamer-kalkan-hakon-s-fan-s-fonte-micro-atx-vidro-temperado-duplo-usb-3-0-panoramico-branco--mp957671463/p",
    "targetPrice": 190,
    "category": "fontes",
    "price": 219.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214174156/image-0.jpg?v=639124968261130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte Shild 900W 80 Plus Bronze PFC AT Preta Multi - GM103 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-shild-900w-80-plus-bronze-pfc-at-preta-multi-gm103-1j7z85256825h342/p",
    "targetPrice": 620,
    "category": "fontes",
    "price": 699.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37748477/Fonte-Shild-900W-80-Plus-Bronze-PFC-AT-Preta-Multi---GM103.jpg?v=639260401559200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gabinete Gamer Kalkan Husk Lite S/fan S/fonte Micro-atx Vidro Temperado Preto - Klk00070 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/gabinete-gamer-kalkan-husk-lite-s-fan-s-fonte-micro-atx-vidro-temperado-preto-klk00070-mp957529981/p",
    "targetPrice": 160,
    "category": "fontes",
    "price": 185.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213623618/image-0.jpg?v=639106638227670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "POWER BANK 65W NOTE TABL (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/power-bank-65w-note-tabl-8326853/p",
    "targetPrice": 140,
    "category": "fontes",
    "price": 165.56,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37125829/image-8f36d690854646898a602fc577a31ff3.jpg?v=639010642942570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte Gamer Dash 500w Vfg500wpr Com Ventoinha Led Rgb Preto Vinik (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fonte-gamer-dash-500w-vfg500wpr-com-ventoinha-led-rgb-preto-vinik-mp957895367/p",
    "targetPrice": 180,
    "category": "fontes",
    "price": 201.08,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215029296/image-0.jpg?v=639155166152200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Carregador de Parede 3 em 1 Turbo 65W Branco Multi - CB202 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/carregador-de-parede-3-em-1-turbo-65w-branco-multi-cb202-17948o250143x6d4/p",
    "targetPrice": 150,
    "category": "fontes",
    "price": 169.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37909027/Carregador-de-Parede-3-em-1-Turbo-65W-Branco-Multi---CB202.jpg?v=639304307524530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte De Alimentação Atx Cx650 650w 80 Plus Bronze Preto Corsair (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fonte-de-alimentacao-atx-cx650-650w-80-plus-bronze-preto-corsair-mp957843104/p",
    "targetPrice": 610,
    "category": "fontes",
    "price": 681.46,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214833017/image-0.jpg?v=639149023752730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte para Fita de LED Chaveada 12V 3A Gaya (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-para-fita-de-led-chaveada-12v-3a-gaya-8377946/p",
    "targetPrice": 50,
    "category": "fontes",
    "price": 65.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37472602/image-88faaf5029664f09b507d36e4211df49.jpg?v=639137648230600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte De Alimentação Mag A650bn 650w 80 Plus Bronze Preto Msi (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fonte-de-alimentacao-mag-a650bn-650w-80-plus-bronze-preto-msi-mp957842326/p",
    "targetPrice": 670,
    "category": "fontes",
    "price": 749.89,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214844759/image-0.jpg?v=639149058662370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte para Fita de LED 5A Gaya Driver (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fonte-para-fita-de-led-5a-gaya-driver-8379777/p",
    "targetPrice": 140,
    "category": "fontes",
    "price": 164.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37483117/image-540119e7f5744859b42674376e58eca5.jpg?v=639143050566500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fonte 650w Cooler Master - Pfc Ativo - 80 Plus Gold - Atx 3.1 - Mpe-6502-acaag-3bbr (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fonte-650w-cooler-master-pfc-ativo-80-plus-gold-atx-3-1-mpe-6502-acaag-3bbr-mp957325297/p",
    "targetPrice": 480,
    "category": "fontes",
    "price": 539.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/212767271/image-0.jpg?v=639059431964230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fritadeira Elétrica Airfryer Oster Inox DiamondTech 7,5L Inox (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-inox-diamondtech-7-5l-com-visor-transparente-110v-oster/p",
    "targetPrice": 350,
    "category": "cozinha",
    "price": 399.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37885264/01---Primeiro---CKSTAF75WDSSDF.jpg?v=639287048021670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Panela de Pressão Tramontina Vancouver Preta 4,5 L (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/panela-de-pressao-tramontina-vancouver-preta-4-5-l-3235955/p",
    "targetPrice": 170,
    "category": "cozinha",
    "price": 195,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/134234745/panela-pressao-tramont-vanc-efct-pt-4-5l-1.jpg?v=638351476212900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Forno Multi GO256 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-oven-10l-110v-multi/p",
    "targetPrice": 260,
    "category": "cozinha",
    "price": 299.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37885442/1551464-800-auto.webp?v=639287296564570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Panela de Pressão Tramontina Vancouver Vermelha 4,5 L (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/panela-de-pressao-tramontina-vancouver-vermelha-4-5-ll-3591875/p",
    "targetPrice": 170,
    "category": "cozinha",
    "price": 195,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213629461/3591875_1.jpg?v=639107527746400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fritadeira Air Fryer Oven Britânia 12L 1800W Inox BFR2100P (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fritadeira-air-fry-oven-bfr2100p-12l-1800w-britania-2757364480/p",
    "targetPrice": 440,
    "category": "cozinha",
    "price": 499.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/408512/2757364501_1SZ.jpg?v=638832833590900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Panela De Pressão Effect Alumínio Vancouver Antiaderente 24 Cm 6 L Preto - Tramontina 20592424 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/panela-de-pressao-effect-aluminio-vancouver-antiaderente-24-cm-6-l-preto-tramontina-20592424-mp934907520/p",
    "targetPrice": 200,
    "category": "cozinha",
    "price": 223.52,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/130272299/f6282637bb50475991287d5689e09ec8.jpg?v=638304155765900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer 11 em 1 Oven Digital Wap Waod4 Painel Touch 11l Fritadeira Elétrica 10 Receitas Pré-programadas (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-11-em-1-oven-digital-wap-waod4-painel-touch-11l-fritadeira-eletrica-10-receitas-pre-programadas-1790p1853e4h9961/p",
    "targetPrice": 370,
    "category": "cozinha",
    "price": 411.71,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37929407/Air-Fryer-11-em-1-Oven-Digital-Wap-Waod4-Painel-Touch-11l-Fritadeira-Eletrica-10-Receitas-Pre-programadas.jpg?v=639316328270670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Panela de Pressão Effect Alumínio Revestimento Antiaderente 20 cm 4,5 L Preto - Tramontina 20591420 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/panela-de-pressao-effect-aluminio-revestimento-antiaderente-20-cm-45-l-preto-tramontina-20591420-mp934906544/p",
    "targetPrice": 150,
    "category": "cozinha",
    "price": 176.16,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/135035972/a175a3add4a84134bc573ccd8d88d5a5.jpg?v=638371159585830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer 11 em 1 Oven Digital Wap Waod4 Painel Touch 11l Fritadeira Elétrica 10 Receitas Pré-programadas (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-11-em-1-oven-digital-wap-waod4-painel-touch-11l-fritadeira-eletrica-10-receitas-pre-programadas-17dx9u0339255457/p",
    "targetPrice": 380,
    "category": "cozinha",
    "price": 428.98,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37930948/Air-Fryer-11-em-1-Oven-Digital-Wap-Waod4-Painel-Touch-11l-Fritadeira-Eletrica-10-Receitas-Pre-programadas.jpg?v=639316331219200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Elgin Facilita Fry 3,5l Sem Óleo Preta (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/air-fryer-elgin-facilita-fry-3-5l-sem-oleo-preta-mp957984323/p",
    "targetPrice": 140,
    "category": "cozinha",
    "price": 165.56,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215748145/image-0.jpg?v=639185910189270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fritadeira Elétrica Air Fryer Mondial AFN-40-BI 4L 1500W Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-mondial-family-afn-40-bi-preto-4l-com-timer-8297074/p",
    "targetPrice": 240,
    "category": "cozinha",
    "price": 273.58,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36981113/image-f43e4a4ccf744bda9901967ecf30c2f6.jpg?v=639287916178270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Electrolux 5,6L Efficient por Rita Lobo (EAF40) 127V (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/air-fryer-electrolux-56l-efficient-por-rita-lobo-eaf40-127v-3915093/p",
    "targetPrice": 350,
    "category": "cozinha",
    "price": 392.13,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/193249953/3915093_3914798_a.jpg?v=638856836242130000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Britânia 4,2L  Antiaderente 1500W BFR37 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/air-fryer-britania-4-2l-antiaderente-1500w-bfr37-178846gp3a167835/p",
    "targetPrice": 190,
    "category": "cozinha",
    "price": 219.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37904735/127V.jpg?v=639300043537070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Mondial Forno Oven AFON-12L-BI Preto e Inox 12 Litros 220V (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/fritadeira-eletrica-air-fryer-mondial-12lafon12lbi-2000w-pretoinox-220v-3374890/p",
    "targetPrice": 490,
    "category": "cozinha",
    "price": 549,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/136921246/air-fryer-mondial-oven-afon-12l-pt-220v-1.jpg?v=638422190007170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Fritadeira Elétrica Sem Óleo Mondial AFN-51-BI 5L 1500W Preta (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/fritadeira-a-ar-special-line-mondial-afn-51-bi-5l-preto-3057257608/p",
    "targetPrice": 440,
    "category": "cozinha",
    "price": 499.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37852802/AFN-51-BI---Foto-01.jpg?v=639295021933370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Air Fryer Oven Philco 11l 8 Funções Visor 1800w Paf11b 110v (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/air-fryer-oven-philco-11l-8-funcoes-visor-1800w-paf11b-110v-mp957333839/p",
    "targetPrice": 310,
    "category": "cozinha",
    "price": 349.9,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/212909696/image-0.jpg?v=639062616295230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 12700F, 8GB Ddr4, SSD 512GB, Wifi, Geforce GT 2GB, Windows 11 Pro Preto 3G031 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-12700f-8gb-ddr4-ssd-512gb-wifi-geforce-gt-2gb-windows-11-pro-preto-3g031-17wh876712016m62/p",
    "targetPrice": 4060,
    "category": "memoria",
    "price": 4519.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37705560/Computador-3Green-Intel-i7-12700F-8GB-Ddr4-SSD-512GB-Wifi-Geforce-GT-2GB-Windows-11-Pro-Preto-3G031.jpg?v=639234305738700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe MSI MAG X870E-P WIFI (AM5 - DDR5 8200) Chipset X870 Wi-Fi 7 3x Slots M.2 ATX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-msi-mag-x870e-p-wifi-am5-ddr5-8200-chipset-x870-wi-fi-7-3x-slots-m-2-atx-mp957997380/p",
    "targetPrice": 3110,
    "category": "memoria",
    "price": 3459.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215943748/image-0.jpg?v=639196536483730000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 8700, 16GB Ddr4, SSD 512GB, Wifi, Windows 11 Pro Preto 3G010 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-8700-16gb-ddr4-ssd-512gb-wifi-windows-11-pro-preto-3g010-1h78o767n1201742/p",
    "targetPrice": 2840,
    "category": "memoria",
    "price": 3159.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37705476/Computador-3Green-Intel-i7-8700-16GB-Ddr4-SSD-512GB-Wifi-Windows-11-Pro-Preto-3G010.jpg?v=639234305702930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Gigabyte B650MH (AM5 - DDR5 6400 O.C) - Chipset AMD B650 - USB 3.2 - Slot M.2 - Micro ATX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-b650mh-am5-ddr5-6400-o-c-chipset-amd-b650-usb-3-2-slot-m-2-micro-atx-mp955832580/p",
    "targetPrice": 1160,
    "category": "memoria",
    "price": 1289.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215731495/image-0.jpg?v=639184836101600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 8700, 16GB Ddr4, SSD 1TB, Wifi, Windows 11 Pro Preto 3G011 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-8700-16gb-ddr4-ssd-1tb-wifi-windows-11-pro-preto-3g011-178na767120z1746/p",
    "targetPrice": 3130,
    "category": "memoria",
    "price": 3479.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37706110/Computador-3Green-Intel-i7-8700-16GB-Ddr4-SSD-1TB-Wifi-Windows-11-Pro-Preto-3G011.jpg?v=639234305959030000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus B650M-AYW (AM5 - DDR5 8000 O.C) Chipset AMD Wi-Fi 6 2 Slots M.2 Micro ATX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-b650m-ayw-am5-ddr5-8000-o-c-chipset-amd-wi-fi-6-2-slots-m-2-micro-atx-mp957997583/p",
    "targetPrice": 1080,
    "category": "memoria",
    "price": 1209.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216213071/image-0.jpg?v=639210252462170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 10700F, 16GB Ddr4, SSD 512GB Nvme, Geforce GT 2GB Wifi, 3GP-017 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-10700f-16gb-ddr4-ssd-512gb-nvme-geforce-gt-2gb-wifi-3gp-017--h17r531064371i36/p",
    "targetPrice": 3900,
    "category": "memoria",
    "price": 4339.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35778146/Computador-3Green-Intel-i7-10700F-16GB-Ddr4-SSD-512GB-Nvme-Geforce-GT-2GB-Wifi-3GP-017.jpg?v=638899904871970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus Tuf Gaming X870plus Wifi Chipset X870 Amd Am5 Wifi 7 Atx Ddr5 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-tuf-gaming-x870plus-wifi-chipset-x870-amd-am5-wifi-7-atx-ddr5-mp958253494/p",
    "targetPrice": 2640,
    "category": "memoria",
    "price": 2939,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216960630/image-0.jpg?v=639258600178170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 8700, 16GB Ddr4, SSD 1TB, Wifi, Windows 11 Pro Preto 3G011 Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-8700-16gb-ddr4-ssd-1tb-wifi-windows-11-pro-preto-3g011-bivolt-z17a962z24807058/p",
    "targetPrice": 3130,
    "category": "memoria",
    "price": 3479.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37934790/Computador-3Green-Intel-i7-8700-16GB-Ddr4-SSD-1TB-Wifi-Windows-11-Pro-Preto-3G011-Bivolt.jpg?v=639318989288170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus TUF Gaming B850M-E WiFi AM5 4x DDR5 AMD B850 mATX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-tuf-gaming-b850m-e-wifi-am5-4x-ddr5-amd-b850-matx-mp958166161/p",
    "targetPrice": 1670,
    "category": "memoria",
    "price": 1859,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216614742/image-0.jpg?v=639229254245100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 12700F, 16GB Ddr4, SSD 1TB, Wifi, Geforce GT 2GB, Windows 11 Pro Preto 3G033 Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-12700f-16gb-ddr4-ssd-1tb-wifi-geforce-gt-2gb-windows-11-pro-preto-3g033-bivolt-17x9a622480k7057/p",
    "targetPrice": 4790,
    "category": "memoria",
    "price": 5329.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37934442/Computador-3Green-Intel-i7-12700F-16GB-Ddr4-SSD-1TB-Wifi-Geforce-GT-2GB-Windows-11-Pro-Preto-3G033-Bivolt.jpg?v=639318989091100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus Prime B550M-A Ddr4 Am4 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-prime-b550m-a-ddr4-am4-mp957663493/p",
    "targetPrice": 630,
    "category": "memoria",
    "price": 704,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/214138882/image-0.jpg?v=639257844231700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 10700F, 16GB Ddr4, SSD 512GB Nvme, Geforce GT 2GB Wifi, 3GP-017 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-10700f-16gb-ddr4-ssd-512gb-nvme-geforce-gt-2gb-wifi-3gp-017--179621r9n4043o95/p",
    "targetPrice": 3900,
    "category": "memoria",
    "price": 4339.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37935867/Computador-3Green-Intel-i7-10700F-16GB-Ddr4-SSD-512GB-Nvme-Geforce-GT-2GB-Wifi-3GP-017.jpg?v=639318990984370000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus Prime A520m-r Am4 - Ddr4 - Usb 3.2 - Slot M.2 - Micro Atx - 90MB1H60-M0EAY0 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-prime-a520m-r-am4-ddr4-usb-3-2-slot-m-2-micro-atx-90mb1h60-m0eay0-mp957499393/p",
    "targetPrice": 590,
    "category": "memoria",
    "price": 659.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213495289/image-0.jpg?v=639094578309470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Computador 3Green Intel i7 12700F, 16GB Ddr4, SSD 512GB, Wifi, Geforce GT 2GB, Windows 11 Pro Preto 3G032 Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/computador-3green-intel-i7-12700f-16gb-ddr4-ssd-512gb-wifi-geforce-gt-2gb-windows-11-pro-preto-3g032-bivolt-1z796z2248067b36/p",
    "targetPrice": 4490,
    "category": "memoria",
    "price": 4999.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37934298/Computador-3Green-Intel-i7-12700F-16GB-Ddr4-SSD-512GB-Wifi-Geforce-GT-2GB-Windows-11-Pro-Preto-3G032-Bivolt.jpg?v=639318989015200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Gigabyte Am4 B550m K 4xddr4(máx128gb) 4 Sata 2 M.2 2xusb 3.2 4xusb 2.0 1xhdmi - Gigabyte (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-am4-b550m-k-4xddr4-max128gb-4-sata-2-m-2-2xusb-3-2-4xusb-2-0-1xhdmi-gigabyte-mp958279698/p",
    "targetPrice": 750,
    "category": "memoria",
    "price": 836.79,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217043746/image-0.jpg?v=639270006166870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Bateria Moeda Lítio Duracell CR2032 3V Cartela com 2 Unidades (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/pilha-alcalina-2032-com-2-duracell-2659429358/p",
    "targetPrice": 20,
    "category": "placas-mae",
    "price": 30.92,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/456760/2659429358_1_xlarge.jpg?v=638750825431470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte Amd B650m D3hp (rev. 1.0) Am5 4xddr5 Dimm 192gb Hdmi Displayport (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-amd-b650m-d3hp-rev-1-0-am5-4xddr5-dimm-192gb-hdmi-displayport-mp937560854/p",
    "targetPrice": 1240,
    "category": "placas-mae",
    "price": 1380.75,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198414013/image-0.jpg?v=638911606198970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Principal para Condensadora LG EBR82870716 220V (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-principal-para-condensadora-lg-ebr82870716-220v-r1r74725507o2098/p",
    "targetPrice": 580,
    "category": "placas-mae",
    "price": 652,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/31615898/Placa-Principal-Para-Condensadora-LG-EBR82870716---220V.jpg?v=638841187536900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte Amd (am5) Micro Atx Ddr5 - B650m Aorus Elite 1.0 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-amd-am5-micro-atx-ddr5-b650m-aorus-elite-1-0-mp938013589/p",
    "targetPrice": 1960,
    "category": "placas-mae",
    "price": 2188.77,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198353111/image-0.jpg?v=638911491859970000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "All in One Positivo Union C4120B-21 Intel (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/all-in-one-positivo-union-c4120b-21-intel-8340220/p",
    "targetPrice": 2020,
    "category": "placas-mae",
    "price": 2249.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37208529/image-6efd0b8bbc1c4067aab7038b2d6bcf86.jpg?v=639029778394400000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte Amd B650m D3hp Rev 10 Am5 4xddr5 Dimm 192gb Hdmi Displayport Gigabyte (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-amd-b650m-d3hp-rev-10-am5-4xddr5-dimm-192gb-hdmi-displayport-gigabyte-mp958279584/p",
    "targetPrice": 920,
    "category": "placas-mae",
    "price": 1033.22,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/217043742/image-0.jpg?v=639270006154530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Interface Lavadora Brastemp Hulter BWL11A V1 V2 HT7L2210P Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-interface-para-lavadora-brastemp-hulter-bwl11a-v1-v2-ht7l2210p-bivolt-17c6072580t2c391/p",
    "targetPrice": 100,
    "category": "placas-mae",
    "price": 116,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36944498/Placa-de-Interface-para-Lavadora-Brastemp-Hulter-BWL11A-V1-V2-HT7L2210P---Bivolt.jpg?v=638986586443300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte Amd (am5) Ddr5 Atx - B650 Aorus Pro Ax 1.0 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-amd-am5-ddr5-atx-b650-aorus-pro-ax-1-0-mp938900317/p",
    "targetPrice": 3500,
    "category": "placas-mae",
    "price": 3899.74,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198359487/image-0.jpg?v=638911496383670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Eletrônica Interface Lavadora Brastemp (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-eletronica-interface-lavadora-brastemp-179r4414432b63z8/p",
    "targetPrice": 230,
    "category": "placas-mae",
    "price": 255.67,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37933264/Placa-Eletronica-Interface-Lavadora-Brastemp.jpg?v=639318127917200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mãe Asus Prime A620AM-K (AM5 - Displayport) Chipset AMD A620AM-K - RGB Aura Sync - Micro ATX (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-asus-prime-a620am-k-am5-displayport-chipset-amd-a620am-k-rgb-aura-sync-micro-atx-mp957997644/p",
    "targetPrice": 850,
    "category": "placas-mae",
    "price": 949.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216210295/image-0.jpg?v=639210180186070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Capa do queimador int mw (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/capa-do-queimador-int-mw-7483255278/p",
    "targetPrice": 10,
    "category": "placas-mae",
    "price": 15.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/29911777/7483255280_1_xlarge.jpg?v=638755818368670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte B550m, Am4 4xddr4(máx128gb), 4 Sata, 1 M.2, 2xusb 3.2, 4xusb 2.0, 1xhdmi (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-b550m-am4-4xddr4-max128gb-4-sata-1-m-2-2xusb-3-2-4xusb-2-0-1xhdmi-mp934957481/p",
    "targetPrice": 1000,
    "category": "placas-mae",
    "price": 1118.25,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/181200099/image-0.jpg?v=638688858690030000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Potência e Interface para Lavadora Brastemp BWL11 V1 e V2 Hulter Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-potencia-e-interface-hulter-bwl11-v1-e-v2-ht7l2081p-bivolt-7228136490/p",
    "targetPrice": 150,
    "category": "placas-mae",
    "price": 167,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/964806/7228136490_1_xlarge.jpg?v=638750896115100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte Amd (am4) Micro Atx Ddr4 - A520m K V2 1.0 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-amd-am4-micro-atx-ddr4-a520m-k-v2-1-0-mp937448775/p",
    "targetPrice": 600,
    "category": "placas-mae",
    "price": 676.16,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/198412201/image-0.jpg?v=638911603993870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa de Interface para Lavadora Brastemp BWL11 V1 V2 Hulter HT7L2200P Bivolt (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/placa-de-interface-para-lavadora-brastemp-hulter-bwl11-v1-v2-ht7l2200p-bivolt-17k580y403613f59/p",
    "targetPrice": 100,
    "category": "placas-mae",
    "price": 114,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37515774/Placa-de-Interface-para-Lavadora-Brastemp-Hulter-BWL11-V1-V2-HT7L2200P---Bivolt.jpg?v=639159166341100000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Placa Mae Gigabyte B550m K, Chipset B550, Amd Am4, 4 Soquetes Ddr4, M.2, Matx, Ddr4 U Unica Unica (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/placa-mae-gigabyte-b550m-k-chipset-b550-amd-am4-4-soquetes-ddr4-m2-matx-ddr4-u-unica-unica-mp935745064/p",
    "targetPrice": 1110,
    "category": "placas-mae",
    "price": 1237.01,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/135322959/31932a0be9ad4999a7db145bea182ce3.jpg?v=638375488711300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robô Aspirador de Pó Britânia 18W (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/robo-aspirador-de-po-britania-18w-8298303/p",
    "targetPrice": 330,
    "category": "casa-ferramentas",
    "price": 369.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37000125/image-02de3763195248baafc147548b0bb21c.jpg?v=638993593791930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robo Aspirador De Po Portatil Automatico 1200pa Recarregavel Branco (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/robo-aspirador-de-po-portatil-automatico-1200pa-recarregavel-branco-mp950294014/p",
    "targetPrice": 350,
    "category": "casa-ferramentas",
    "price": 399,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/182854675/image-0.jpg?v=638730931063530000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robô Aspirador de Pó 3 em 1 Electrolux Experience ERB20 Bateria Recarregável Cinza (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/robo-aspirador-de-po-electrolux-3-em-1-com-sensor-antiqueda-experience-ate-2h20-min-cinza-erb20--174r089s84281c95/p",
    "targetPrice": 470,
    "category": "casa-ferramentas",
    "price": 529.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36809917/Bivolt.jpg?v=638985592198470000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robo Aspirador De Po Portatil Automatico 1200pa Recarregavel Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/robo-aspirador-de-po-portatil-automatico-1200pa-recarregavel-preto-mp950293982/p",
    "targetPrice": 350,
    "category": "casa-ferramentas",
    "price": 399,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/182852914/image-0.jpg?v=638730926788900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robô Aspirador de Pó Electrolux Home-E Power Experience ERB30 Bateria Recarregável Grafite (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/robo-aspirador-de-po-electrolux-home-e-power-experience-com-autonomous-technology-erb30--174092a61e00r719/p",
    "targetPrice": 530,
    "category": "casa-ferramentas",
    "price": 599.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35874131/Bivolt.jpg?v=638985552717200000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador De Pó Robo Praticci Aar01i04 Preto Com Carregamento Usb 3 Watts 3.7 Volts - 13927 - Agratto Agratto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/aspirador-de-po-robo-praticci-aar01i04-preto-com-carregamento-usb-3-watts-3-7-volts-13927-agratto-ag-mp951763531/p",
    "targetPrice": 190,
    "category": "casa-ferramentas",
    "price": 221.12,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/191256625/image-0.jpg?v=638820882589070000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robô Aspirador de Pó e Mop Wap Robot W96 30W Bivolt Grafite (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/robo-aspirador-wap-w96-30w--8298301/p",
    "targetPrice": 360,
    "category": "casa-ferramentas",
    "price": 410.42,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37000078/image-67eda0c22441469f8a728af808f27f6b.jpg?v=638993593786770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador De Pó Robo Wap Robot W4000 3 Em 1 Smart 127v (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/aspirador-de-po-robo-wap-robot-w4000-3-em-1-smart-127v-mp957409747/p",
    "targetPrice": 2900,
    "category": "casa-ferramentas",
    "price": 3230.15,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213176003/image-0.jpg?v=639081450594800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador de Pó Vertical 2 em 1 Gaabor Smart Sweep GVCW-M15A 1000W Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/aspirador-de-po-2-em-1-gaabor-com-filtro-hepa-1000w-smart-sweep-preto-8407202/p",
    "targetPrice": 90,
    "category": "casa-ferramentas",
    "price": 104.99,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37712883/image-bb107c04e6c648878bd41293e72b6071.jpg?v=639238903059930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador De Pó Robo Wap Robot W3000 3 Em 1 Smart Bivolt (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/aspirador-de-po-robo-wap-robot-w3000-3-em-1-smart-bivolt-mp957409689/p",
    "targetPrice": 1930,
    "category": "casa-ferramentas",
    "price": 2147.04,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/213175406/image-0.jpg?v=639081450317570000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador de Pó Robô 3 em 1 Philco PAS23 35W Bivolt Preto (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/aspirador-de-po-robo-philco-3-em-1-pas23-1786734r4w806m96/p",
    "targetPrice": 370,
    "category": "casa-ferramentas",
    "price": 422,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37689303/Aspirador-de-Po-Robo-Philco-3-em-1-PAS23.jpg?v=639225694914500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robo Aspirador De Po E Mop TP-TAPO RV20 MAX 5300PA Com Navegacao Lidar E Controle Por App (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/robo-aspirador-de-po-e-mop-tp-tapo-rv20-max-5300pa-com-navegacao-lidar-e-controle-por-app-mp958063607/p",
    "targetPrice": 2450,
    "category": "casa-ferramentas",
    "price": 2730.35,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216170644/image-0.jpg?v=639208525962700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robô Aspirador de Pó Wap Robot W3000 3 em 1 com Navegação e Mapeamento Varre Aspira Passa Pano 2 Horas de Autonomia (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/robo-aspirador-de-po-wap-robot-w3000-3-em-1-com-navegacao-e-mapeamento-varre-aspira-passa-pano-2-horas-de-autonomia-17901y864u627b89/p",
    "targetPrice": 1610,
    "category": "casa-ferramentas",
    "price": 1798.53,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37929388/Robo-Aspirador-de-Po-Wap-Robot-W3000-3-em-1-com-Navegacao-e-Mapeamento-Varre-Aspira-Passa-Pano-2-Horas-de-Autonomia.jpg?v=639316328263000000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Aspirador De Po Robo Agratto Praticci Aar01i-04 Usb 3w Preto (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/aspirador-de-po-robo-agratto-praticci-aar01i-04-usb-3w-preto-mp951989837/p",
    "targetPrice": 300,
    "category": "casa-ferramentas",
    "price": 336.17,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/192768885/image-0.jpg?v=638845656419270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Furadeira de Impacto Reversível Skil 1/2 570W 6555 (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/furadeira-de-impacto-reversivel-skil-1-2-570w-6555-7434478263/p",
    "targetPrice": 270,
    "category": "casa-ferramentas",
    "price": 310,
    "imageUrl": "https://americanas.vteximg.com.br/arquivos/ids/8619864/7434478263_1_xlarge.jpg?v=638752403934330000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Robo Aspirador De Po Samsung Powerbot E Vr05r5050wk Bivolt (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/robo-aspirador-de-po-samsung-powerbot-e-vr05r5050wk-bivolt-mp955457579/p",
    "targetPrice": 3160,
    "category": "casa-ferramentas",
    "price": 3512.5,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/206265602/image-0.jpg?v=638980092246270000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card McAfee Anti-Virus 1 PC (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mcafee-anti-virus-1-pc-r29-90/p",
    "targetPrice": 20,
    "category": "software",
    "price": 29.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/37233618/ESD_Standard_McAfee AntivirusMAR_Q2-2025_.jpg?v=639040180948670000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Windows 11 Home, 64 Bits, Licença Original, Chave Vitalícia - Cartão Físico (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-windows-11-home-64-bits-licenca-original-chave-vitalicia-cartao-fisico-mp955861332/p",
    "targetPrice": 890,
    "category": "software",
    "price": 989.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/207635913/image-0.jpg?v=639013146220900000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card McAfee Total Protection 5 Device (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mcafee-total-protection-5-device-r79-90/p",
    "targetPrice": 70,
    "category": "software",
    "price": 79.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35898025/196742064001.png?v=638920023343770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Windows 11 Pro, 32/64 Bits, Licença Original, Chave Vitalícia - Cartão Físico (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-windows-11-pro-32-64-bits-licenca-original-chave-vitalicia-cartao-fisico-mp958635255/p",
    "targetPrice": 880,
    "category": "software",
    "price": 979,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/218385182/image-0.jpg?v=639312162219170000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card McAfee Total Protection 1 Device (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/mcafee-total-protection-1-device-r49-90/p",
    "targetPrice": 40,
    "category": "software",
    "price": 49.9,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/36724528/196742063981.png?v=638927000941930000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Windows 11 Pro, 32/64 Bits, Licença Original, Chave Vitalícia - Cartão Físico (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-windows-11-pro-32-64-bits-licenca-original-chave-vitalicia-cartao-fisico-mp955915012/p",
    "targetPrice": 1070,
    "category": "software",
    "price": 1189.46,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/207950891/image-0.jpg?v=639021000759600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card Razer Gold (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/razer-gold-r10/p",
    "targetPrice": 10,
    "category": "software",
    "price": 5,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35866195/799366500957.png?v=638917574636800000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft 365 Personal Office 1 Licença 12meses Mídia Física (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-365-personal-office-1-licenca-12meses-midia-fisica-mp934204704/p",
    "targetPrice": 440,
    "category": "software",
    "price": 489.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/123528963/12e0baae554246b38be73d7b184db1fb.jpg?v=638248941465700000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card Google Play (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/google-play-online-pod-variable30-300/p",
    "targetPrice": 20,
    "category": "software",
    "price": 30,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35897942/799366895572.png?v=638971913839500000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Office 365 Personal - Anual 1 Usuário - 1tb De Armazenamento OneDrive - ESD - QQ2-00008AL (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-office-365-personal-anual-1-usuario-1tb-de-armazenamento-onedrive-esd-qq2-00008al-mp957997341/p",
    "targetPrice": 530,
    "category": "software",
    "price": 599.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215809312/image-0.jpg?v=639191424197230000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card Uber Digital (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/uber-2024-20-500/p",
    "targetPrice": 20,
    "category": "software",
    "price": 25,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35902116/196742092073.png?v=638971858800830000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Office 365 Family Assinatura 12 Meses Para 6 Usuários 6gq-01405 Versão Download (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-office-365-family-assinatura-12-meses-para-6-usuarios-6gq-01405-versao-download-mp958231731/p",
    "targetPrice": 570,
    "category": "software",
    "price": 639.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216878167/image-0.jpg?v=639247506627770000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card Netflix (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/netflix-70-700/p",
    "targetPrice": 60,
    "category": "software",
    "price": 70,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35898126/799366874270.png?v=638971948428600000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Office 365 Personal ESD - Licença de 3 Meses para 1 Usuário - Versão Download - QQ2-01975 (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-office-365-personal-esd-licenca-de-3-meses-para-1-usuario-versao-download-qq2-01975-mp958084355/p",
    "targetPrice": 100,
    "category": "software",
    "price": 118.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/216251183/image-0.jpg?v=639213708284630000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Gift Card Netflix Digital (exemplo)",
    "store": "americanas",
    "url": "https://www.americanas.com.br/netflix-r50/p",
    "targetPrice": 40,
    "category": "software",
    "price": 50,
    "imageUrl": "https://americanas.vtexassets.com/arquivos/ids/35847341/Netflix-DDP.png?v=638918099763870000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  },
  {
    "name": "Microsoft Office 365 Personal Licença De 3 Meses Para 1 Usuário 1 Tb De Armazenamento OneDrive Kaspersky Antivírus Premium Licença De 3 Meses (exemplo)",
    "store": "carrefour",
    "url": "https://www.carrefour.com.br/microsoft-office-365-personal-licenca-de-3-meses-para-1-usuario-1-tb-de-armazenamento-onedrive-kaspe-mp957997296/p",
    "targetPrice": 170,
    "category": "software",
    "price": 193.99,
    "imageUrl": "https://carrefourbr.vtexassets.com/arquivos/ids/215808893/image-0.jpg?v=639191418541300000",
    "checkedAt": "2026-12-11T14:05:06.000Z"
  }
]
