"""Export and import an Excel-compatible CSV with JSON cells for nested fields."""
import argparse
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
database = root / 'data' / 'ingredients.jsonl'
fields = ['_id', 'name', 'english', 'inci', 'aliases', 'cas', 'formula',
          'chemical', 'efficacy', 'mechanism', 'delivery', 'products', 'stage',
          'classifications', 'sources', 'reviewStatus', 'updatedAt']
nested = {'aliases', 'products', 'classifications', 'sources'}

parser = argparse.ArgumentParser()
parser.add_argument('action', choices=['export', 'import'])
parser.add_argument('file', type=Path)
args = parser.parse_args()

if args.action == 'export':
    with args.file.open('w', encoding='utf-8-sig', newline='') as output:
        writer = csv.DictWriter(output, fieldnames=fields)
        writer.writeheader()
        for line in database.read_text(encoding='utf-8').splitlines():
            record = json.loads(line)
            writer.writerow({field: json.dumps(record[field], ensure_ascii=False)
                             if field in nested else record[field] for field in fields})
else:
    with args.file.open(encoding='utf-8-sig', newline='') as source:
        reader = csv.DictReader(source)
        if not set(fields).issubset(reader.fieldnames or []):
            raise ValueError('CSV is missing required columns.')
        records = [
            {field: json.loads(row[field] or '[]') if field in nested
             else (row[field] or None) if field in {'cas', 'formula'}
             else row[field] for field in fields}
            for row in reader
        ]
    if not records or len({row['_id'] for row in records}) != len(records):
        raise ValueError('CSV is empty or contains duplicate IDs.')
    # Validate taxonomy and build search fields before replacing the existing data.
    categories = [json.loads(line) for line in (root / 'data' / 'categories.jsonl').read_text(encoding='utf-8').splitlines()]
    paths = {(track['name'], first['name'], second) for track in categories
             for first in track['children'] for second in first['children']}
    for row in records:
        if not row['_id'] or not row['name'] or not row['english'] or not row['classifications']:
            raise ValueError('Missing identity or classification.')
        if any((path['track'], path['level1'], path['level2']) not in paths for path in row['classifications']):
            raise ValueError(f"Unknown classification: {row['_id']}")
    database.write_text(''.join(json.dumps(row, ensure_ascii=False) + '\n' for row in records), encoding='utf-8')
    import runpy
    runpy.run_path(str(root / 'scripts' / 'prepare_data.py'), run_name='__main__')
