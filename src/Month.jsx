import { useState } from "react";
import { MN, META, RAW, IC, dig } from "./data.js";
import { PAN, LUN } from "./tithi.js";
import { festImg } from "./festivals.js";

export function Fi({ f, big }) {
  const [bad, setBad] = useState(false);
  const cls = "fi" + (big ? " big" : "");
  return bad
    ? <span className={cls}>{f.emoji}</span>
    : <img className={cls} alt="" src={`${import.meta.env.BASE_URL}festivals/${f.key}.png`} onError={() => setBad(true)} />;
}

const WF = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const SH = ["र", "सो", "मं", "बु", "गु", "शु", "श"];
const GEN = new RegExp("^(" + LUN.join("|") + ") (अमावास्या|पौर्णिमा)$");
const txt = (e) => e.t.split(", ").filter((p) => !GEN.test(p)).join(", ");

export default function Month({ m }) {
  const now = new Date();
  const [sel, setSel] = useState(null);
  const first = new Date(2027, m, 1).getDay();
  const n = new Date(2027, m + 1, 0).getDate();
  const cols = Math.ceil((first + n) / 7);
  const ev = {};
  RAW[m].forEach((e) => { ev[e.d] = e; });
  const rows = [];
  for (let w = 0; w < 7; w++) {
    rows.push(<div key={"l" + w} className={"kl kl" + w}><b>{SH[w]}</b><span>{WF[w]}</span></div>);
    for (let c = 0; c < cols; c++) {
      const d = c * 7 + w - first + 1;
      if (d < 1 || d > n) { rows.push(<div key={w + "-" + c} className={"kc ke r" + w} />); continue; }
      const e = ev[d], hol = e?.k === "h", f = e && festImg(e.t);
      const today = now.getFullYear() === 2027 && now.getMonth() === m && now.getDate() === d;
      rows.push(
        <div key={w + "-" + c} className={"kc r" + w + (w === 0 || hol ? " red" : "") + (today ? " today" : "")} onClick={() => setSel({ d, w, e })}>
          {e && IC[e.k] && <span className="ic">{IC[e.k]}</span>}
          {f && <Fi f={f} />}
          <div className="tl"><span className="mn">{(PAN[m][d] || "").split(" ")[0]} </span>{(PAN[m][d] || "").split(" ").slice(1).join(" ")}</div>
          <div className="et" style={hol ? { color: "var(--sun)" } : null}>{e ? txt(e) : ""}</div>
          <div className="kd">{dig(d)}</div>
        </div>
      );
    }
  }
  return (
    <div className="wrap mp" id={"m" + m}>
      <div className="head">
        <div className="title">{MN[m]} {dig(2027)}</div>
        <div className="shake">{META[m]}</div>
        <div className="brand2">मराठी कॅलेंडर</div>
        <div className="num">{dig(m + 1)}</div>
      </div>
      <div className="kscroll"><div className="kal" style={{ "--cols": cols }}>{rows}</div></div>
      <div className="leg">● अमावास्या · ○ पौर्णिमा · 🪔 संकष्टी चतुर्थी · ⚑ एकादशी · लाल = रविवार/सण/सुट्टी</div>
      <div className="list">
        <h2>{MN[m]} – सण, व्रते व विशेष दिन</h2>
        <ul style={{ padding: 0, margin: 0 }}>
          {RAW[m].map((e) => (
            <li key={e.d} className={e.k === "h" ? "h" : ""}><span>{dig(e.d)}</span>{(IC[e.k] || "") + " " + e.t}</li>
          ))}
        </ul>
      </div>
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div>
            <h2 style={{ margin: 0, color: "var(--sun)" }}>{dig(sel.d)} {MN[m]} 2027</h2>
            <p>{WF[sel.w]} · {PAN[m][sel.d]}</p>
            {sel.e && festImg(sel.e.t) && <Fi f={festImg(sel.e.t)} big />}
            <p style={{ fontSize: 18, fontWeight: 600 }}>{sel.e ? (IC[sel.e.k] || "") + " " + sel.e.t : "विशेष नोंद नाही"}</p>
            <button onClick={() => setSel(null)}>बंद करा</button>
          </div>
        </div>
      )}
    </div>
  );
}
