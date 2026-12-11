# Gera server/seedData.ts a partir dos 51 existentes + colheita.
# Uso: python3 scripts/gen_seed.py
# - existing: /tmp/mp-existing.json (51, sem preço — ficam sem histórico)
# - harvest:  /tmp/mp-harvest.json (novos, com preço + foto verificados)
# - checkedAt dos colhidos: mtime do arquivo da colheita (hora real da colheita)
import json
import os
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

existing = json.load(open('/tmp/mp-existing.json', encoding='utf-8'))
harvest = json.load(open('/tmp/mp-harvest.json', encoding='utf-8'))
harvest_mtime = os.path.getmtime('/tmp/mp-harvest.json')
checked_at = datetime.fromtimestamp(harvest_mtime, tz=timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')


def target(price: float) -> int:
    return max(10, int(price * 0.9 // 10) * 10)


# A categoria da colheita vem do termo buscado, mas a busca da loja devolve
# produtos vagamente relacionados (ex.: um notebook no termo "processador").
# Corrige pelos termos fortes do nome — mais específico primeiro.
import re

RULES = [
    ('informatica', ['notebook', 'tablet', 'impressora', 'webcam', 'roteador']),
    ('tv-video', ['smart tv', 'televis', ' tv ']),
    ('monitores', ['monitor']),
    ('celulares', ['smartphone', 'iphone', 'celular', 'xiaomi']),
    ('perifericos', ['teclado', 'mouse']),
    ('pc-gamer', ['placa de video', 'placa de vídeo', 'rtx', 'rx 7', 'gpu']),
    ('processadores', ['processador', 'ryzen', 'intel core']),
    ('placas-mae', ['placa mae', 'placa-mãe']),
    ('memoria', ['memoria ram', 'memória ram', 'ddr4', 'ddr5']),
    ('armazenamento', ['ssd', 'hd externo', 'pendrive']),
    ('fontes', ['fonte']),
    ('pc-gamer', ['gabinete', 'water cooler', 'ventoinha', 'cooler']),
    ('console', ['playstation', 'xbox', 'nintendo', 'dualsense']),
    ('audio', ['fone', 'headset', 'caixa de som', 'microfone']),
    ('cozinha', ['air fryer', 'liquidificador', 'cafeteira', 'panela de pressao',
                 'panela de pressão', 'microondas', 'batedeira', 'sanduicheira',
                 'fritadeira']),
    ('casa-inteligente', ['echo', 'alexa', 'lampada inteligente', 'lâmpada inteligente',
                          'aspirador rob', 'fechadura digital', 'camera de seguranca',
                          'câmera de segurança']),
    ('casa-ferramentas', ['furadeira', 'parafusadeira', 'lavadora de alta pressao',
                          'lavadora de alta pressão', 'serra circular', 'aspirador de p']),
    ('software', ['windows', 'microsoft 365', 'antivirus', 'gift card']),
]


def recategorize(name: str, fallback: str) -> str:
    n = ' ' + name.lower() + ' '
    for cat, keys in RULES:
        for k in keys:
            if k in n:
                return cat
    # 'controle' e 'jogo' só são console com a plataforma junto (senão pode
    # ser controle remoto de TV, por exemplo).
    if ('controle' in n or 'jogo' in n) and any(
        w in n for w in ['ps5', 'ps4', 'xbox', 'playstation', 'nintendo', 'switch']
    ):
        return 'console'
    return fallback


def esc(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


lines = []
lines.append('// Seed do Monitor de Preços — gerado por scripts/gen_seed.py a partir')
lines.append('// de scripts/harvest.mjs (colheita nas buscas das lojas) + os 51 exemplos')
lines.append('// originais. Cada produto tem link real da página do produto. Os colhidos')
lines.append('// já nascem com o preço verificado (primeira entrada do histórico) e')
lines.append('// com a foto — nada aqui é inventado: preço e foto vieram da resposta')
lines.append('// da loja no momento da colheita (checkedAt abaixo).')
lines.append("import type { CategoryId, StoreId } from '../shared/types'")
lines.append('')
lines.append('export interface SeedDef {')
lines.append('  name: string')
lines.append('  store: StoreId')
lines.append('  url: string')
lines.append('  targetPrice: number')
lines.append('  category: CategoryId')
lines.append('  price?: number')
lines.append('  imageUrl?: string | null')
lines.append('  checkedAt?: string')
lines.append('}')
lines.append('')
entries = []


def entry_block(name, store, url, target_price, category, price=None, image=None, checked=None):
    b = ['  {']
    b.append(f"    name: {esc(name)},")
    b.append(f"    store: '{store}',")
    b.append(f"    url: {esc(url)},")
    b.append(f"    targetPrice: {target_price},")
    b.append(f"    category: '{category}',")
    if price is not None:
        b.append(f"    price: {price},")
        b.append(f"    imageUrl: {esc(image)},")
        b.append(f"    checkedAt: '{checked}'")
    b.append('  },')
    return b


for e in existing:
    name = e['name'] if e['name'].endswith('(exemplo)') else e['name'] + ' (exemplo)'
    entries.append(entry_block(name, e['store'], e['url'], e['targetPrice'], e['category']))

for h in harvest:
    entries.append(entry_block(
        h['name'] + ' (exemplo)', h['store'], h['url'], target(h['price']),
        recategorize(h['name'], h['category']),
        price=h['price'], image=h['imageUrl'], checked=checked_at))

# O TS não aceita um literal de array com 3.000+ objetos (TS2590: união
# complexa demais) — divide em lotes de 400, cada um com anotação própria.
CHUNK = 400
chunks = [entries[i:i + CHUNK] for i in range(0, len(entries), CHUNK)]
for ci, chunk in enumerate(chunks):
    lines.append(f'const SEED_CHUNK_{ci}: SeedDef[] = [')
    for block in chunk:
        lines.extend(block)
    lines.append(']')
    lines.append('')
lines.append('export const SEED_DEFS: SeedDef[] = [')
for ci in range(len(chunks)):
    lines.append(f'  ...SEED_CHUNK_{ci},')
lines.append(']')
lines.append('')

out = os.path.join(ROOT, 'server', 'seedData.ts')
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print(f'seedData.ts: {len(existing) + len(harvest)} defs ({len(existing)} originais + {len(harvest)} colhidos), checkedAt={checked_at}')
from collections import Counter
print('por loja:', Counter([e['store'] for e in existing] + [h['store'] for h in harvest]))
print('por categoria:', Counter([e['category'] for e in existing] + [recategorize(h['name'], h['category']) for h in harvest]))
print('tamanho:', os.path.getsize(out), 'bytes')
