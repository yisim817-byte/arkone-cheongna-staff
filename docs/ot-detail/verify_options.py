"""Verify ot_options.json against ot_notice.txt (Ⅳ 선택품목, lines 1739-2976).

Run from this directory:  python3 -I verify_options.py

Checks, for every price entry:
  1. deposit == round(total * 0.1) and deposit + balance == total
  2. the comma-formatted total / deposit / balance each appear in notice lines 1739-2976
  3. every type in a paid variant's `types` has a `prices` entry (or is listed in the
     top-level `unresolved` array); prices keys must be listed in `types`; no type is
     priced twice for the same plan within an item; free variants carry no prices
  4. per-item summary: which types have at least one paid variant
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
FIRST, LAST = 1739, 2976
TYPES = ['105OA', '105OB', '105OC', '105OD', '121OA', '121OB', '136OA', '136OB']

data = json.load(open(os.path.join(HERE, 'ot_options.json'), encoding='utf-8'))
lines = open(os.path.join(HERE, 'ot_notice.txt'), encoding='utf-8').read().split('\n')
section = '\n'.join(lines[FIRST - 1:LAST])

unresolved = set()
for u in data.get('unresolved', []):
    for t in u.get('types', []):
        unresolved.add((u['item'], u['plan'], t))

fails = []
ok = 0


def record(passed, check, where, plan, typ, detail):
    global ok
    if passed:
        ok += 1
    else:
        fails.append((check, where, plan, typ, detail))


def in_notice(n):
    s = f'{n:,}'
    return re.search(r'(?<![\d,])' + re.escape(s) + r'(?![\d,])', section) is not None


summary = []
n_items = n_variants = n_prices = 0
for g in data['groups']:
    for it in g['items']:
        n_items += 1
        where = f"{g['id']}/{it['id']}"
        paid_types = set()
        priced = {}
        for v in it['variants']:
            n_variants += 1
            plan = v['plan']
            label = plan + (f" [{v['option']}]" if v.get('option') else '')
            for t in v['types']:
                if t not in TYPES and t != 'ALL':
                    record(False, '3', where, label, t, 'unknown type')
            if not v['paid']:
                record(not v.get('prices'), '3', where, label, '-', 'free variant has prices')
                continue
            prices = v.get('prices', {})
            for t in v['types']:
                paid_types.add(t)
                has = t in prices or (it['id'], plan, t) in unresolved
                record(has, '3', where, label, t, 'type has no price and is not listed as unresolved')
            for t, p in prices.items():
                n_prices += 1
                tot, dep, bal = p['total'], p['deposit'], p['balance']
                record(dep == round(tot * 0.1) and dep + bal == tot, '1', where, label, t,
                       f'{tot:,} / {dep:,} / {bal:,}  (expected deposit {round(tot * 0.1):,}, sum {dep + bal:,})')
                missing = [f'{x:,}' for x in (tot, dep, bal) if not in_notice(x)]
                record(not missing, '2', where, label, t, 'not found in notice: ' + ', '.join(missing))
                record(t in v['types'], '3', where, label, t, 'priced type not listed in types')
                key = (plan, v.get('option'), t)
                record(key not in priced, '3', where, label, t, 'type priced twice for this plan')
                priced[key] = p
        order = [t for t in TYPES + ['ALL'] if t in paid_types]
        summary.append((where, it['name'], order))

print(f"groups {len(data['groups'])}  items {n_items}  variants {n_variants}  price entries {n_prices}  "
      f"unresolved {len(data.get('unresolved', []))}")
print()
print('Per-item summary (types with at least one paid variant)')
w = max(len(s[0]) for s in summary)
for where, name, order in summary:
    flag = '' if order in (TYPES, ['ALL']) else f'   ({len(order)}/8)'
    print(f'  {where:<{w}}  {name:<14}  {" ".join(order)}{flag}')
print()
if fails:
    print('FAILURES')
    print(f"  {'chk':<4}{'item':<36}{'plan':<24}{'type':<7}detail")
    for c, where, plan, t, detail in fails:
        print(f'  {c:<4}{where:<36}{plan:<24}{t:<7}{detail}')
else:
    print('FAILURES: none')
if data.get('unresolved'):
    print()
    print('UNRESOLVED (excluded from check 3)')
    for u in data['unresolved']:
        print(f"  {u['item']} {u['plan']} {','.join(u['types'])}: {u.get('reason', '')}")
print()
print(f'OK {ok}  FAIL {len(fails)}')
sys.exit(1 if fails else 0)
