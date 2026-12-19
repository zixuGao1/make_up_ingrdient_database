"""Validate JSON Lines records and generate the local mini program seed."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]

def read_collection(name):
    records = [json.loads(line) for line in (root / 'data' / f'{name}.jsonl').read_text(encoding='utf-8').splitlines() if line.strip()]
    ids = [record['_id'] for record in records]
    if len(set(ids)) != len(ids):
        raise ValueError(f'Duplicate IDs in {name}')
    return records

ingredients = read_collection('ingredients')
categories = read_collection('categories')
paths = {
    (track['name'], first['name'], second)
    for track in categories for first in track['children'] for second in first['children']
}
for item in ingredients:
    if not item['name'] or not item['english'] or not item['classifications']:
        raise ValueError(f"Missing identity or classification: {item['_id']}")
    stage = item['stage']
    keys = {'*', '*|' + stage}
    for path in item['classifications']:
        parts = (path['track'], path['level1'], path['level2'])
        if parts not in paths:
            raise ValueError(f"Unknown classification for {item['_id']}: {parts}")
        for end in range(1, 4):
            prefix = '|'.join(parts[:end])
            keys.update((prefix, prefix + '|' + stage))
    item['filterKeys'] = sorted(keys)
    item['searchText'] = ' '.join(str(value) for value in [
        item['name'], item['english'], item['inci'], item['cas'] or '', item['formula'] or '',
        item['efficacy'], item['mechanism'], *item['aliases'],
        *['|'.join((path['track'], path['level1'], path['level2'])) for path in item['classifications']],
    ]).lower()

(root / 'data' / 'ingredients.jsonl').write_text(
    ''.join(json.dumps(record, ensure_ascii=False) + '\n' for record in ingredients), encoding='utf-8')
(root / 'miniprogram' / 'data' / 'seed.ts').write_text(
    'import { Ingredient, Category } from "./types"\n\nexport const ingredients: Ingredient[] = '
    + json.dumps(ingredients, ensure_ascii=False, indent=2)
    + '\n\nexport const categories: Category[] = '
    + json.dumps(categories, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'Validated {len(ingredients)} ingredients and {len(categories)} tracks.')
