"""Build the browser catalog from the unmodified sponsor files."""
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
def read_csv(file):
    with (root / 'data' / file).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))
careers = read_csv('carreras.csv')
profiles = read_csv('perfiles.csv')
mapping = json.loads((root / 'data/clases.json').read_text(encoding='utf-8'))
assert len(careers) == 40 and len(profiles) == 10
assert {row['id'] for row in careers} == {f'C{i:02}' for i in range(1,41)} == set(mapping['carreras'])
assert {row['id'] for row in profiles} == {f'P{i:02}' for i in range(1,11)}
keys = ('id','nombre','tipo','area','duracion_anios','pension_mensual_min_soles_ref','pension_mensual_max_soles_ref','requisitos','cursos_relacionados','intereses_afines','salidas_laborales')
assert all(all(row.get(key) for key in keys) for row in careers)
for row in careers:
    for key in keys[4:7]:
        row[key] = int(row[key])
    for key in keys[7:]:
        row[key] = [x.strip() for x in row[key].split(';') if x.strip()]
    assert row['duracion_anios'] > 0
    assert 0 <= row[keys[5]] <= row[keys[6]]
    assert row['tipo'] in ('Carrera universitaria', 'Programa técnico')
    row.update({k: mapping['carreras'][row['id']][k] for k in ('principal','secundaria')})
(root / 'lib/catalog.json').write_text(json.dumps(careers, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')
(root / 'tests/profiles.json').write_text(json.dumps(profiles, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')
