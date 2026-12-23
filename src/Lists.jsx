import { useState } from "react";
import { MN, META, WD, RAW, IC, dig } from "./data.js";
import { MUHURAT, FAQ } from "./extra.js";
import { tl, LUN } from "./tithi.js";

const rows = (kinds) => RAW.reduce((a, r, mi) => a.concat(r.filter((e) => kinds.includes(e.k)).map((e) => ({ ...e, mi }))), []);
const wd = (mi, d) => WD[new Date(2027, mi, d).getDay()] + "वार";

function Table({ head, children }) {
  return <div className="tw"><table className="t"><thead><tr>{head.map((x) => <th key={x}>{x}</th>)}</tr></thead><tbody>{children}</tbody></table></div>;
}

export function Listing({ title, kinds, note }) {
  return (
    <div className="page">
      <h1>{title}</h1>{note && <p>{note}</p>}
      <Table head={["तारीख", "वार", "दिनविशेष"]}>
        {rows(kinds).map((e) => (
          <tr key={e.mi + "-" + e.d} className={e.k === "h" ? "h" : ""}>
            <td>{dig(e.d)} {MN[e.mi]}</td><td>{wd(e.mi, e.d)}</td><td>{(IC[e.k] || "") + " " + e.t}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}

export function Muhurat() {
  return (
    <div className="page">
      <h1>विवाह मुहूर्त २०२७</h1>
      <p>संदर्भासाठी यादी – अंतिम निर्णयापूर्वी आपल्या गुरुजी/पंचांगाकडून खात्री करा.</p>
      <Table head={["महिना", "मुहूर्त तारखा"]}>
        {MN.map((m, i) => <tr key={m}><td>{m}</td><td>{MUHURAT[i]}</td></tr>)}
      </Table>
    </div>
  );
}

export function Panchang() {
  const t = new Date();
  const init = t.getFullYear() === 2027 ? t : new Date(2027, 0, 1);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const [v, setV] = useState(iso(init));
  const [, mo, d] = v.split("-").map(Number), mi = mo - 1;
  const e = RAW[mi].find((x) => x.d === d);
  const step = (n) => { const x = new Date(2027, mi, d + n); if (x.getFullYear() === 2027) setV(iso(x)); };
  return (
    <div className="page">
      <h1>आजचे मराठी पंचांग</h1>
      <div className="pan">
        <div className="nav">
          <button onClick={() => step(-1)}>← मागील</button>
          <input type="date" min="2027-01-01" max="2027-12-31" value={v} onChange={(x) => x.target.value && setV(x.target.value)} />
          <button onClick={() => step(1)}>पुढील →</button>
          <button onClick={() => setV(iso(init))}>आज</button>
        </div>
        <h2>{wd(mi, d)}, {dig(d)} {MN[mi]}, {dig(2027)}</h2>
        <p>{META[mi]} · {tl(mi, d)}</p>
        <p className="big">{e ? (IC[e.k] || "") + " " + e.t : "या दिवशी विशेष नोंद नाही"}</p>
        <a href="#/" onClick={() => setTimeout(() => document.getElementById("m" + mi)?.scrollIntoView({ behavior: "smooth" }), 100)}>{MN[mi]} महिना पहा →</a>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <div className="page">
      <h2>वारंवार विचारले जाणारे प्रश्न</h2>
      {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}

const GEN = new RegExp("^(" + LUN.join("|") + ") (अमावास्या|पौर्णिमा)$");

export function Tithis({ title, word, kind, note }) {
  const items = [];
  RAW.forEach((r, mi) => {
    const days = new Date(2027, mi + 1, 0).getDate();
    for (let d = 1; d <= days; d++) {
      const lab = tl(mi, d), e = r.find((x) => x.d === d);
      if (lab.includes(word) || (e && e.k === kind)) items.push({ mi, d, lab, e });
    }
  });
  const icon = kind === "a" ? "●" : "○";
  return (
    <div className="page">
      <h1>{title} ({dig(items.length)})</h1>{note && <p>{note}</p>}
      <Table head={["तारीख", "वार", "तिथी", "विशेष"]}>
        {items.map(({ mi, d, lab, e }) => (
          <tr key={mi + "-" + d}>
            <td>{dig(d)} {MN[mi]}</td>
            <td>{wd(mi, d)}</td>
            <td>{icon} {lab}</td>
            <td>{e ? e.t.split(", ").filter((p) => !GEN.test(p)).join(", ") : ""}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
