# 근린생활시설 면적·가격표(2026.12.02) pdftotext 결과를 JSON 으로. 행마다 합계 검산.
import re, json, sys
def parse(path, block):
    rows = []
    for line in open(path, encoding='utf-8'):
        m = re.search(r'\b([12]\d\d)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)%\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d.]+)%', line)
        if not m: continue
        g = m.groups(); n = lambda s: int(s.replace(',', ''))
        r = dict(no=g[0], floor=int(g[0][0]), ex=float(g[1]), ct=float(g[2]), land=float(g[3]),
                 exPy=float(g[4]), ctPy=float(g[5]), landPy=float(g[6]), ratio=float(g[7]),
                 landAmt=n(g[8]), bldAmt=n(g[9]), vat=n(g[10]), total=n(g[11]), net=n(g[12]), vatRate=float(g[13]))
        errs = []
        if r['landAmt'] + r['bldAmt'] != r['net']: errs.append('land+bld!=net')
        if r['net'] + r['vat'] != r['total']: errs.append('net+vat!=total')
        if abs(r['bldAmt'] * 0.1 - r['vat']) > 1: errs.append('vat!=bld*10%')
        for a, b in (('ex', 'exPy'), ('ct', 'ctPy'), ('land', 'landPy')):
            if abs(r[a] * 0.3025 - r[b]) > 0.011: errs.append(f'{a}->py')
        if abs(r['ex'] / r['ct'] * 100 - r['ratio']) > 0.06: errs.append('ratio')
        if errs: print(block, r['no'], errs, file=sys.stderr)
        rows.append(r)
    return rows
ark = parse(sys.argv[1], 'M5'); peak = parse(sys.argv[2], 'B1')
print('ark', len(ark), sum(1 for r in ark if r['floor'] == 1), sum(1 for r in ark if r['floor'] == 2), 'peak', len(peak), sum(1 for r in peak if r['floor'] == 1), sum(1 for r in peak if r['floor'] == 2), file=sys.stderr)
for nm, rs in (('ark', ark), ('peak', peak)):
    for f in (1, 2):
        x = [r for r in rs if r['floor'] == f]
        print(nm, f, 'ex', round(sum(r['ex'] for r in x), 2), 'ct', round(sum(r['ct'] for r in x), 2), 'total', min(r['total'] for r in x), max(r['total'] for r in x), 'net', min(r['net'] for r in x), max(r['net'] for r in x), file=sys.stderr)
json.dump({'M5': ark, 'B1': peak}, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
