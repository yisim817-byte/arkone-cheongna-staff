import { useRef, useState } from "react";
import { Shell } from "@/components/layout";
import { BASIS, FLOORS, SIDES, TOTAL, TYPES, UNITS, UNIT_NOTE, VIEW_NOTE, id, range, unitSrc, viewSrc, viewText } from "./data";
import { AreaTable, FloorPrices, OptionTable, PaymentTable, PlanPair, UnitImg, ViewPic, Zoom } from "./parts";
import { FAQ } from "./site";

const TEL = "tel:1666-4250";
const UNIT_ORDER = ["136OB", "121OA", "105OD", "105OB"];
/** 타입의 유닛 사진. 침실이 먼저, 복도는 뒤 */
const photos = (type: string) => UNITS.filter((u) => u.type === type).sort((a, b) => Number(a.room === "복도") - Number(b.room === "복도"));

function PriceCard() {
  return (
    <>
      <div className="g-card g-price">{TYPES.map((t) => <a key={t.type} href={`/officetel#${id(t.type)}`}><b>{t.type}</b><span>{range(t)}</span></a>)}</div>
      <p className="nx-note">{BASIS}</p>
    </>
  );
}
function Visit({ text, children }: { text: string; children: React.ReactNode }) {
  return <div className="g-go"><p>{text}</p><div>{children}</div></div>;
}

export function Home() {
  const [type, setType] = useState(UNIT_ORDER[0]);
  const [at, setAt] = useState(0);
  const [floor, setFloor] = useState<number>(40);
  const box = useRef<HTMLDivElement>(null);
  const list = photos(type);
  const go = (n: number) => box.current?.scrollTo({ left: n * box.current.clientWidth, behavior: "smooth" });
  const pick = (ty: string) => { setType(ty); setAt(0); box.current?.scrollTo({ left: 0 }); };
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w g-top" aria-label="견본주택 유닛 사진과 등록">
          <div className="g-hero">
            <div className="g-bars" role="group" aria-label="사진 순서">{list.map((u, n) => <button key={u.file} type="button" aria-current={n === at} aria-label={`${n + 1}번째 사진 ${u.room}`} onClick={() => go(n)} />)}</div>
            <div ref={box} className="g-swipe" tabIndex={0} aria-label="유닛 사진, 옆으로 넘기기" onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
              {list.map((u, n) => <figure key={u.file}><UnitImg u={u} eager={n === 0} /><figcaption>견본주택 유닛 · {u.room}</figcaption></figure>)}</div>
          </div>
          <div>
            <h1 className="g-h">청라 아크원 푸르지오<br />오피스텔, 지금 계약 가능</h1>
            <p className="g-sub">전용 105 · 121 · 136㎡ · 견본주택 유닛 4타입 사진</p>
            <div className="g-chips" role="group" aria-label="타입 선택">{UNIT_ORDER.map((ty) => <button key={ty} type="button" aria-pressed={ty === type} onClick={() => pick(ty)}>{ty}</button>)}</div>
            <Visit text="등록하시면 담당자가 방문 일정을 안내합니다"><a href="/register">사전고객등록</a><a href="/visit">방문예약</a></Visit>
          </div>
        </section>
        <section className="nx-w g-sec"><h2>타입별 공급금액</h2><PriceCard /></section>
        <section className="nx-w g-sec"><h2>높이별 주변 전경</h2>
          <figure className="g-view"><img src={viewSrc(floor, "bridge")} width={1600} height={1067} alt={viewText(floor)} data-view={floor} loading="lazy" decoding="async" />
            <div role="group" aria-label="높이 선택">{FLOORS.map((f) => <button key={f} type="button" aria-pressed={f === floor} onClick={() => setFloor(f)}>{f}층</button>)}</div></figure>
          <p className="nx-note">{VIEW_NOTE}</p></section>
        <section className="nx-w g-sec"><h2>견본주택 유닛</h2>
          <div className="g-units">{UNIT_ORDER.map((ty) => <a key={ty} href={`/unit#${id(ty)}`} aria-label={`${ty} 유닛 사진 보기`}><UnitImg u={photos(ty)[1]} /><span>{ty}</span></a>)}</div>
          <p className="nx-note">{UNIT_NOTE}</p></section>
        <section className="nx-w g-sec"><h2>많이 묻는 것</h2><dl className="g-qa">{FAQ.map(([q, a]) => <div key={q} className="g-card"><dt>{q}</dt><dd>{a}</dd></div>)}</dl></section>
        <section className="nx-w g-sec"><h2>방문 안내</h2>
          <div className="g-two"><figure className="g-map"><img src="/resources/img/sub/contact_map_img_1.v4.jpg" alt="견본주택 약도" loading="lazy" /></figure>
            <Visit text="견본주택은 사전 예약제입니다"><a href="/visit">방문예약</a><a href={TEL}>전화 1666-4250</a></Visit></div></section>
        <section className="nx-w g-sec g-end"><h2>더 보기</h2>
          <div className="g-links"><a href="/officetel">오피스텔 평면 · 층별 금액 · 옵션</a><a href="/officetel#payment">납부 조건</a><a href="/commercial">상업시설 점포 배치 · 분양가</a><a href="/103b">아파트 103㎡B 계약 안내</a></div></section>
      </div>
    </Shell>
  );
}

function PlanFold({ type }: { type: string }) {
  return <details className="g-fold"><summary>평면 보기</summary><PlanPair type={type} /></details>;
}

export function Officetel() {
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w"><h1 className="g-h">오피스텔 {TOTAL}실 · 8개 타입</h1><PriceCard /><p className="g-now">지금 계약 가능 · 계약 가능한 호실은 상담 때 안내</p></section>
        <section className="nx-w g-types">
          {TYPES.map((t) => (
            <article key={t.type} id={id(t.type)} className="g-card g-type">
              <h2>{t.type}<small>전용 {t.exclusive_m2.toFixed(4)}㎡ · {t.units}실</small></h2>
              <p className="g-won">{range(t)}</p>
              <PlanFold type={t.type} />
              <div className="g-two"><AreaTable t={t} /><FloorPrices type={t.type} /></div>
              <a className="nx-btn" href="/register?product=officetel">이 타입으로 사전고객등록</a>
            </article>
          ))}
        </section>
        <section className="nx-w g-sec g-end"><h2>유상옵션 · 납부 조건</h2><div className="g-two"><div id="option" className="g-card g-pad"><OptionTable /></div><div id="payment" className="g-card g-pad"><PaymentTable /></div></div></section>
      </div>
    </Shell>
  );
}

export function Unit() {
  return (
    <Shell>
      <div className="nx g-end">
        <section className="nx-w"><h1 className="g-h">견본주택 유닛 · 4개 타입</h1><p className="nx-note">{UNIT_NOTE}</p></section>
        <div className="nx-w g-types">
          {UNIT_ORDER.map((ty) => {
            const t = TYPES.find((x) => x.type === ty)!;
            return (
              <section key={ty} id={id(ty)} className="g-card g-type">
                <h2>{ty}<small>전용 {t.exclusive_m2.toFixed(2)}㎡</small></h2>
                <div className="g-rooms">{photos(ty).map((u) => <figure key={u.file}><Zoom src={unitSrc(u.file)} alt={`견본주택 ${ty} 유닛 ${u.room}`} title={`${ty} · ${u.room}`}><UnitImg u={u} /></Zoom><figcaption>{u.room}</figcaption></figure>)}</div>
                <PlanFold type={ty} />
                <a className="nx-btn nx-btn--l" href={`/officetel#${id(ty)}`}>{ty} 공급금액 보기</a>
              </section>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

export function View() {
  return (
    <Shell>
      <div className="nx g-end">
        <section className="nx-w"><h1 className="g-h">높이별 주변 전경</h1><p className="nx-note">{VIEW_NOTE}</p></section>
        <div className="nx-w g-types">
          {[...FLOORS].reverse().map((f) => (
            <section key={f} className="g-card g-type"><h2>약 {f}층 높이</h2>
              <div className="g-rooms">{SIDES.map((s) => <figure key={s.key}><Zoom src={viewSrc(f, s.key)} alt={`${viewText(f)}, ${s.label}`} title={`약 ${f}층 높이 · ${s.label}`}><ViewPic floor={f} side={s.key} /></Zoom><figcaption>{s.label}</figcaption></figure>)}</div></section>
          ))}
          <section className="g-card g-type"><h2>단지 1층 배치</h2><figure className="g-map"><img src="/cm/img/m5-1f.webp" width={1400} height={1026} loading="lazy" alt="단지 1층 배치 그림. 앞쪽 101~118호는 상업시설" /></figure><p className="nx-note">101~118은 상업시설 점포 번호입니다. 이해를 돕기 위한 그림으로 실제와 다를 수 있습니다</p></section>
        </div>
      </div>
    </Shell>
  );
}
