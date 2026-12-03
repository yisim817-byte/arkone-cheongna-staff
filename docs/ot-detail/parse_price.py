import re, json, sys
lines = open(sys.argv[1], encoding='utf-8').read().split('\n')
seg = lines[210:1300]
TYPES = ['105OA','105OB','105OC','105OD','121OA','121OB','136OA','136OB']
cur = None; rows = []
num = r'[\d,]+'
pat = re.compile(r'^(\d{1,2})(?:\s*~\s*(\d{1,2}))?\s+(\d+)\s+('+num+r')\s+('+num+r')\s+('+num+r')\s+('+num+r')\s+('+num+r')\s+('+num+r')\s+('+num+r')(.*)$')
for ln in seg:
    s = re.sub(r'^[^\d]*?(?=\d{1,2}\s+\d+\s+[\d,]{9,})', '', ln.strip().replace('\\~','~'))
    m0 = re.match(r'^(105O[A-D]|121O[AB]|136O[AB])\b', s)
    if m0: cur = m0.group(1)
    m = pat.match(s)
    if m and cur:
        f1 = int(m.group(1)); f2 = int(m.group(2) or f1)
        vals = [int(x.replace(',','')) for x in m.groups()[3:10]]
        rest = re.findall(num, m.group(11))
        rows.append(dict(type=cur, floor_from=f1, floor_to=f2, units=int(m.group(3)), land=vals[0], build=vals[1], vat=vals[2], total=vals[3], dep1=vals[4], dep2=vals[5], mid1=vals[6], tail=[int(x.replace(',','')) for x in rest]))
bad = [r for r in rows if r['land']+r['build']+r['vat'] != r['total']]
print('rows', len(rows), 'sum-mismatch', len(bad))
for t in TYPES:
    rs = [r for r in rows if r['type']==t]
    if not rs: print(t,'NONE'); continue
    tot = [r['total'] for r in rs]
    print(f"{t}: rows {len(rs)} units {sum(r['units'] for r in rs)} floors {min(r['floor_from'] for r in rs)}~{max(r['floor_to'] for r in rs)} price {min(tot):,}~{max(tot):,}")
print('TOTAL units', sum(r['units'] for r in rows))
json.dump(rows, open(sys.argv[2],'w',encoding='utf-8'), ensure_ascii=False, indent=0)
