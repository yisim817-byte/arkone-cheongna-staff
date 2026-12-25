import { useState } from "react";
import { Shell } from "@/components/layout";
import { BASIS, FLOORS, PLAN_NOTE, SIDES, TOTAL, TYPES, UNITS, UNIT_NOTE, UNIT_TYPES, VIEW_NOTE, id, range, unitSrc, viewSrc, viewText, type Mode } from "./data";
import { AreaTable, FloorPrices, MODE_LABEL, OptionTable, PaymentTable, Plan, PlanPair, PlanSheet, PlanZoom, UnitImg, ViewPic, Zoom } from "./parts";

function PriceList() {
  return (
    <table className="b-list">
      <caption>{BASIS}</caption>
      <thead className="sr-only"><tr><th scope="col">타입</th><th scope="col">전용면적</th><th scope="col">공급금액</th></tr></thead>
      <tbody>{TYPES.map((t) => <tr key={t.type}><th scope="row"><a href={`/officetel#${id(t.type)}`}>{t.type}</a></th><td>{t.exclusive_m2.toFixed(2)}㎡</td><td>{range(t)}</td></tr>)}</tbody>
    </table>
  );
}

export function Home() {
  const [i, setI] = useState(0);
  const [mode, setMode] = useState<Mode>("basic");
  const t = TYPES[i];
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w b-top" aria-label="타입별 평면도와 공급금액">
          <h1>오피스텔 평면도 · 공급금액</h1>
          <div className="b-side">
            <div className="b-tabs" role="group" aria-label="타입 선택">{TYPES.map((x, n) => <button key={x.type} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.type}</button>)}</div>
            <div className="b-pr b-pr--d" aria-live="polite">
              <p>전용 {t.exclusive_m2.toFixed(4)}㎡ · {t.units}실 · 공급금액</p>
              <strong>{range(t)}</strong>
              <p className="nx-note">{BASIS}</p>
              <p className="b-now">지금 계약 가능 · 계약 가능한 호실은 상담 때 안내</p>
            </div>
            <a className="b-more" href={`/officetel#${id(t.type)}`}>{t.type} 층별 공급금액 보기</a>
            <a className="b-more" href={UNIT_TYPES.includes(t.type) ? `/unit#${id(t.type)}` : "/unit"}>{UNIT_TYPES.includes(t.type) ? "이 타입 유닛 사진 보기" : "견본주택 유닛 사진 보기"}</a>
            <a className="b-more" href="/officetel#option">이 타입 옵션 금액 보기</a>
          </div>
          <div className="b-plan">
            <div className="b-main"><Plan type={t.type} mode={mode} /></div>
            <div className="b-cap"><button type="button" onClick={() => setMode(mode === "basic" ? "option" : "basic")}>{t.type} · {MODE_LABEL[mode]}<i>{mode === "basic" ? 1 : 2}/2 ›</i></button><PlanZoom type={t.type} mode={mode} /></div>
            <p className="nx-note">{PLAN_NOTE}</p>
          </div>
        </section>
        <section className="nx-w b-sec"><h2>8개 타입 공급금액</h2><PriceList /></section>
        <section className="nx-w b-sec"><h2>유상옵션 · 납부 조건</h2><div className="b-two"><div><OptionTable /></div><div><PaymentTable /></div></div></section>
        <section className="nx-w b-sec"><h2>견본주택 유닛</h2>
          <div className="b-g4">{UNIT_TYPES.map((ty) => { const u = UNITS.filter((x) => x.type === ty)[1]; return <figure key={ty}><a href={`/unit#${id(ty)}`}><UnitImg u={u} /></a><figcaption>{ty} · {u.room}</figcaption></figure>; })}</div>
          <p className="nx-note">{UNIT_NOTE}</p><a className="b-more" href="/unit">유닛 사진을 평면도와 함께 보기</a></section>
        <section className="nx-w b-sec"><h2>높이별 주변 전경</h2>
          <div className="b-g3">{FLOORS.map((f) => <figure key={f}><a href="/view"><ViewPic floor={f} side="bridge" /></a><figcaption>약 {f}층 높이</figcaption></figure>)}</div>
          <p className="nx-note">{VIEW_NOTE}</p><a className="b-more" href="/view">단지 배치와 조망 사진 보기</a></section>
        <section className="nx-w b-sec b-end"><h2>방문 안내</h2>
          <div className="b-two"><figure className="b-map"><img src="/resources/img/sub/contact_map_img_1.v4.jpg" alt="견본주택 약도" loading="lazy" /></figure>
            <div><p>견본주택은 사전 예약제입니다. 오시기 전에 예약해 주세요.</p><div className="nx-act" style={{ margin: "16px 0" }}><a className="nx-btn" href="/register">사전고객등록</a><a className="nx-btn nx-btn--l" href="/visit">방문예약</a></div>
              <a className="b-more" href="/commercial">상업시설 점포 배치 · 분양가</a><a className="b-more" href="/103b">아파트 103㎡B 계약 안내</a></div></div></section>
      </div>
    </Shell>
  );
}

export function Officetel() {
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w b-sec"><h1 className="b-h1">오피스텔 {TOTAL}실 · 8개 타입</h1><PriceList /><p className="b-now">지금 계약 가능 · 계약 가능한 호실은 상담 때 안내</p></section>
        {TYPES.map((t) => (
          <section key={t.type} id={id(t.type)} className="nx-w b-type">
            <h2>{t.type}<small>전용 {t.exclusive_m2.toFixed(4)}㎡ · {t.units}실</small></h2>
            <p className="b-won">{range(t)}</p>
            <PlanPair type={t.type} />
            <div className="b-two"><AreaTable t={t} /><FloorPrices type={t.type} /></div>
            <a className="nx-btn" href="/register?product=officetel">이 타입으로 사전고객등록</a>
          </section>
        ))}
        <section id="option" className="nx-w b-sec b-end"><h2>유상옵션 · 납부 조건</h2><div className="b-two"><div><OptionTable /></div><div><PaymentTable /></div></div></section>
      </div>
    </Shell>
  );
}

export function Unit() {
  return (
    <Shell>
      <div className="nx b-end" style={{ paddingTop: 0 }}>
        <section className="nx-w b-sec"><h1 className="b-h1">견본주택 유닛 · 4개 타입</h1><p className="nx-note">{UNIT_NOTE}</p></section>
        {UNIT_TYPES.map((ty) => {
          const t = TYPES.find((x) => x.type === ty)!;
          return (
            <section key={ty} id={id(ty)} className="nx-w b-type">
              <h2>{ty}<small>전용 {t.exclusive_m2.toFixed(2)}㎡</small></h2>
              <div className="b-ut" style={{ marginTop: 14 }}>
                <PlanSheet type={ty} />
                <div><div className="b-u">{UNITS.filter((u) => u.type === ty).map((u) => <figure key={u.file}><Zoom src={unitSrc(u.file)} alt={`견본주택 ${ty} 유닛 ${u.room}`} title={`${ty} · ${u.room}`}><UnitImg u={u} /></Zoom><figcaption>{u.room}</figcaption></figure>)}</div>
                  <a className="b-more" href={`/officetel#${id(ty)}`}>{ty} 공급금액 보기</a></div>
              </div>
            </section>
          );
        })}
        <p className="nx-w nx-note">{PLAN_NOTE}</p>
      </div>
    </Shell>
  );
}

export function View() {
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w b-sec"><h1 className="b-h1">단지 배치와 높이별 전경</h1>
          <figure className="b-map"><img src="/cm/img/m5-1f.webp" width={1400} height={1026} alt="단지 1층 배치 그림. 앞쪽 101~118호는 상업시설" /></figure><p className="nx-note">단지 1층 배치 · 101~118은 상업시설 점포 번호입니다. 이해를 돕기 위한 그림으로 실제와 다를 수 있습니다</p></section>
        <section className="nx-w b-sec b-end"><h2>약 20 · 30 · 40층 높이</h2>
          <table className="b-vt"><thead><tr>{SIDES.map((s) => <th key={s.key} scope="col">{s.label}</th>)}</tr></thead>
            {[...FLOORS].reverse().map((f) => <tbody key={f}><tr><th colSpan={3} scope="rowgroup">약 {f}층 높이</th></tr><tr>{SIDES.map((s) => <td key={s.key}><Zoom src={viewSrc(f, s.key)} alt={`${viewText(f)}, ${s.label}`} title={`약 ${f}층 높이 · ${s.label}`}><ViewPic floor={f} side={s.key} /></Zoom></td>)}</tr></tbody>)}</table>
          <p className="nx-note">{VIEW_NOTE}</p></section>
      </div>
    </Shell>
  );
}
