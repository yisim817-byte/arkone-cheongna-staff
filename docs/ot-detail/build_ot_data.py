"""오피스텔 상세 위젯 데이터(public/ot/ot-data.json) 생성.

입력: ot_prices.json(공고문 공급금액표 파싱본), 아래 AREA·GROUPS·LEGEND(공고문 공급대상표·견본주택 안내 화면 대조).
실행: python3 -I build_ot_data.py ot_prices.json ../../public/ot/ot-data.json ../../public/ot/plans
검증: 실수 합계 987, 타입별 공급금액 최저·최고, 납부액 합계 = 공급금액.
"""
import json
import sys

SRC = "오피스텔 분양광고(2026.11.20) 기준, 세부 내용은 공고문 우선"

# 공고문 공급대상표 (전용, 공용, 공급, 기타공용(주차장 포함), 계약, 대지지분) ㎡
AREA = {
    "105OA": (141, [105.8507, 40.7148, 146.5655, 75.1236, 221.6891, 18.3516]),
    "105OB": (141, [105.9997, 39.7470, 145.7467, 75.2293, 220.9760, 18.3774]),
    "105OC": (94, [105.9992, 40.9298, 146.9290, 75.2289, 222.1579, 18.3773]),
    "105OD": (47, [105.9949, 40.9800, 146.9749, 75.2259, 222.2008, 18.3766]),
    "121OA": (141, [121.9951, 45.4781, 167.4732, 86.5814, 254.0546, 21.1505]),
    "121OB": (141, [121.9796, 46.5209, 168.5005, 86.5705, 255.0710, 21.1479]),
    "136OA": (141, [136.8426, 48.7334, 185.5760, 97.1189, 282.6949, 23.7247]),
    "136OB": (141, [136.9776, 51.3164, 188.2940, 97.2147, 285.5087, 23.7481]),
}

# 공급금액표 동·라인 구분. 105OB·121OB 는 301동(층당 1실)과 302·303동(층당 2실) 가격이 다르다.
GROUPS = {
    "105OA": [("301·302·303동", "3호", 3)],
    "105OB": [("301동", "2호", 1), ("302·303동", "2호", 2)],
    "105OC": [("302·303동", "1호", 2)],
    "105OD": [("301동", "1호", 1)],
    "121OA": [("301·302·303동", "5호", 3)],
    "121OB": [("301동", "7호", 1), ("302·303동", "7호", 2)],
    "136OA": [("301·302·303동", "4호", 3)],
    "136OB": [("301·302·303동", "6호", 3)],
}

# 견본주택 안내 화면의 유상옵션 번호(평면 기본형에 표시된 ①~⑭)
L_BASE = ["현관 중문", "벽/바닥 마감재 특화", "조명 특화", "발코니 특화", "현관수납 특화", "드레스룸 특화"]
L_TAIL = ["주방 냉장고·냉장고장", "주방 특화", "욕실 특화", "스마트욕실 도어", "욕실 복합환풍기"]
LEGENDS = {
    "a": L_BASE + ["팬트리 특화", "침실2,3 매립형 붙박이장"] + L_TAIL,
    "b": L_BASE + ["팬트리 특화", "침실2,3 매립형 붙박이장", "세탁실 수납 특화"] + L_TAIL,
    "c": L_BASE + ["서브 마스터룸 특화", "세탁실 수납 특화"] + L_TAIL,
}
LEGEND_OF = {"105OA": "a", "105OB": "a", "105OD": "a", "105OC": "b", "121OA": "b", "121OB": "b", "136OA": "c", "136OB": "c"}

PAY = [
    ["계약금 1차", "계약 시"],
    ["계약금 2차", "계약 후 30일 이내"],
    ["중도금 1회", "2027.07.15"],
    ["중도금 2회", "2028.04.14"],
    ["중도금 3회", "2029.01.15"],
    ["중도금 4회", "2029.09.14"],
    ["중도금 5회", "2030.05.15"],
    ["중도금 6회", "2030.12.16"],
    ["잔금", "입주지정일"],
]

NOTES = [
    "공급금액은 타입·향·층별로 차등 책정했으며 부가가치세가 포함되어 있습니다. 유상옵션은 별도입니다.",
    "인지세·소유권 이전등기비용·취득세 등 제세공과금은 공급금액에 포함되어 있지 않습니다.",
    "계약금은 1차(계약 시)와 2차(계약 후 30일 이내)로 나누어 납부하며, 2차 계약금은 납부일 경과 시 연체료가 적용됩니다.",
    "중도금 납부일은 예정일로 감리자의 공정 확인에 따라 변동될 수 있고, 납부일이 토·일요일 또는 공휴일이면 다음 은행 영업일 기준입니다.",
    "중도금은 공급금액의 60% 범위에서 대출로 납입할 수 있으며, 대출 시 무이자 조건 융자알선이 예정되어 있습니다(대출개시일~최초 입주개시일 전일, 정부정책·금융권 사정에 따라 변경될 수 있음).",
    "대출 미신청·대출 불가 시 계약자가 중도금을 직접 납부해야 합니다. 재외동포·외국인·법인은 중도금 대출에 제한이 있을 수 있습니다.",
    "청약은 타입별로만 받으며(1인 타입별 1건, 최대 8건) 동·호실은 당첨자 발표 시 배정됩니다.",
    "20층은 피난안전층으로 오피스텔 호실이 없습니다. 실별 계약면적은 단수 조정으로 등기면적과 다를 수 있습니다.",
    "전매는 「건축물의 분양에 관한 법률」에 따르며, 사용승인 전 2명 이상에게 전매하거나 알선할 수 없습니다. 관련 법령 개정에 따라 달라질 수 있습니다.",
]

PLAN_NOTE = "평면 이미지는 견본주택 안내 화면을 촬영·보정한 참고용으로 실제와 다를 수 있으며, 공고문과 견본주택이 우선합니다."

# 견본주택 유닛 연출 사진. 유닛이 설치된 4개 타입만 있다(나머지는 사진 없음).
# 원본 사진이 없어 전단 v2(코워크 제작 PDF)에 들어간 사진을 추출해 쓴다. 파일: public/ot/photos/ot-{type}-{n}.webp
PHOTOS = {
    "105OB": ["주방·거실", "침실1", "드레스룸"],
    "105OD": ["거실", "주방", "침실1"],
    "121OA": ["주방·거실", "침실1", "드레스룸"],
    "136OB": ["주방·거실", "거실", "침실1"],
}
PHOTO_NOTE = "견본주택 연출 사진으로 유상옵션과 연출용 가구·소품이 포함되어 있어 실제 시공과 다를 수 있습니다."


def plan_sizes(plans_dir, t):
    from PIL import Image  # 평면 이미지 가로·세로(레이아웃 흔들림 방지용)
    out = {}
    for kind in ("basic", "option"):
        with Image.open(f"{plans_dir}/ot-{t.lower()}-{kind}.webp") as im:
            out[kind] = list(im.size)
    return out


def photo_list(photos_dir, t):
    from PIL import Image
    out = []
    for n, cap in enumerate(PHOTOS.get(t, []), 1):
        f = f"ot-{t.lower()}-{n}.webp"
        with Image.open(f"{photos_dir}/{f}") as im:
            out.append({"f": f, "cap": cap, "w": im.size[0], "h": im.size[1]})
    return out


def main(src, dst, plans_dir):
    photos_dir = plans_dir.rstrip("/").rsplit("/", 1)[0] + "/photos"
    rows = json.load(open(src, encoding="utf-8"))
    types = []
    total_units = 0
    for t, (units, area) in AREA.items():
        trs = [r for r in rows if r["type"] == t]
        groups = []
        i = 0
        for dong, ho, per_floor in GROUPS[t]:
            g = trs[i : i + 47]
            i += 47
            assert len(g) == 47, (t, dong, len(g))
            assert all(r["units"] == per_floor for r in g), (t, dong)
            assert [r["floor_from"] for r in g] == [f for f in range(2, 50) if f != 20], (t, dong)
            out = []
            for r in g:
                tot = r["total"]
                assert r["land"] + r["build"] + r["vat"] == tot
                mids = [r["mid1"]] + r["tail"][:5]
                assert len(set(mids)) == 1
                bal = r["tail"][5]
                assert r["dep1"] + r["dep2"] + sum(mids) + bal == tot
                out.append([r["floor_from"], r["land"], r["build"], r["vat"], tot, r["dep2"], mids[0], bal])
            groups.append({"dong": dong, "ho": ho, "perFloor": per_floor, "rows": out})
        assert i == len(trs), t
        u = sum(g["perFloor"] * 47 for g in groups)
        assert u == units, (t, u, units)
        total_units += u
        tots = [r[4] for g in groups for r in g["rows"]]
        types.append({
            "id": t,
            "units": units,
            "area": area,
            "legend": LEGEND_OF[t],
            "plans": plan_sizes(plans_dir, t),
            "photos": photo_list(photos_dir, t),
            "min": min(tots),
            "max": max(tots),
            "groups": groups,
        })
    assert total_units == 987, total_units
    data = {
        "v": 1,
        "source": SRC,
        "dep1": 10000000,
        "pay": PAY,
        "legends": LEGENDS,
        "planNote": PLAN_NOTE,
        "photoNote": PHOTO_NOTE,
        "notes": NOTES,
        "types": types,
    }
    with open(dst, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    for t in types:
        print(t["id"], t["units"], t["min"], t["max"])


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3])
