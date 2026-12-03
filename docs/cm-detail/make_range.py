# 공개용 상가 데이터: 호실별 금액을 지우고 억원대(부가세 별도 분양가 기준)만 남긴다.
# 사용: python3 make_range.py <build_cm_data.py 결과(정확 금액)> <public/cm/cm-data.json>
# PM 결정(2026-12-03): 상가 상세페이지는 억원대만 공개. 정확 금액 원본은 공개 저장소에 두지 않는다.
import json, sys

src = json.load(open(sys.argv[1], encoding="utf-8"))
assert src["priceMode"] == "exact", "정확 금액 원본을 넣어야 한다"
PRICE = {"landAmt", "bldAmt", "vat", "total"}
out = dict(src)
out["priceMode"] = "range"
out["notes"] = [
    "분양가는 부가세 별도 기준 억원대 구간만 표시합니다. 점포별 분양가·부가세는 상담으로 안내합니다." if n.startswith("분양가는 부가세 별도 금액과") else n
    for n in src["notes"]
]
assert any(n.startswith("분양가는 부가세 별도 기준 억원대") for n in out["notes"])
blocks = []
for b in src["blocks"]:
    o = {k: v for k, v in b.items() if k != "vatRate"}
    keys = b["keys"]
    ni = keys.index("net")
    units = []
    for u in b["units"]:
        r = list(u)
        r[ni] = (u[ni] // 100000000) * 100000000  # 억 단위로 내림: 위젯 band() 결과는 그대로
        for k in PRICE:
            r[keys.index(k)] = None
        units.append(r)
    o["units"] = units
    blocks.append(o)
out["blocks"] = blocks
# 검사: 억 단위 아래 금액이 남지 않았는지
for b in out["blocks"]:
    for u in b["units"]:
        for k, v in zip(b["keys"], u):
            if k in PRICE:
                assert v is None
            if k == "net":
                assert v % 100000000 == 0
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
bands = {}
for b in out["blocks"]:
    for u in b["units"]:
        k = u[b["keys"].index("net")] // 100000000
        bands[(b["short"], k)] = bands.get((b["short"], k), 0) + 1
print(sorted(bands.items()))
