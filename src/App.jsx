import { useState, useEffect } from "react";
import { MN } from "./data.js";
import Month from "./Month.jsx";
import { Listing, Muhurat, Panchang, Faq, Tithis } from "./Lists.jsx";

const useHash = () => {
  const [h, set] = useState(location.hash.slice(1) || "/");
  useEffect(() => {
    const f = () => { set(location.hash.slice(1) || "/"); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return h;
};
const LINKS = [["/", "मुख्यपृष्ठ"], ["/panchang", "आजचे पंचांग"], ["/muhurat", "विवाह मुहूर्त"], ["/ekadashi", "एकादशी"], ["/vrat", "व्रते"], ["/amavasya", "अमावास्या"], ["/purnima", "पौर्णिमा"], ["/festivals", "सण-सुट्ट्या"]];
const ICONS = { "/muhurat": "💍", "/ekadashi": "🪔", "/vrat": "🙏", "/amavasya": "🌑", "/purnima": "🌕", "/festivals": "🎉" };
const go = (p) => { location.hash = p; };
const jump = (i) => setTimeout(() => document.getElementById("m" + i)?.scrollIntoView({ behavior: "smooth" }), 80);

export default function App() {
  const r = useHash();
  let page;
  if (r === "/panchang") page = <Panchang />;
  else if (r === "/muhurat") page = <Muhurat />;
  else if (r === "/ekadashi") page = <Listing title="एकादशी २०२७" kinds={["e"]} note="वर्षातील सर्व २५ एकादशी." />;
  else if (r === "/amavasya") page = <Tithis title="अमावास्या २०२७" word="अमावास्या" kind="a" note="सोमवती, सर्वपित्री, दर्श अमावास्या व ग्रहणाच्या नोंदींसह." />;
  else if (r === "/purnima") page = <Tithis title="पौर्णिमा २०२७" word="पौर्णिमा" kind="p" note="गुरु पौर्णिमा, बुद्ध पौर्णिमा, कोजागरी, दत्त जयंती इत्यादींसह." />;
  else if (r === "/vrat") page = <Listing title="व्रते २०२७ – संकष्टी, अमावास्या, पौर्णिमा" kinds={["s", "a", "p"]} />;
  else if (r === "/festivals") page = <Listing title="सण व सुट्ट्या २०२७" kinds={["h"]} />;
  else page = (<><Panchang />
      <div className="page"><h2>विभाग</h2><div className="tiles">
        {LINKS.slice(2).map(([p, t]) => <a key={p} href={"#" + p}><span>{ICONS[p]}</span>{t}</a>)}
      </div></div>
      {MN.map((_, i) => <Month key={i} m={i} />)}<Faq /></>);
  return (
    <>
      <header className="top"><div className="in">
        <a className="brand" href="#/">🗓️ मराठी कॅलेंडर</a>
        <select aria-label="महिना निवडा" value="" onChange={(e) => { if (r !== "/") go("/"); jump(e.target.value); }}>
          <option value="" disabled>महिना निवडा</option>
          {MN.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
        <nav className="links">
          {LINKS.map(([p, t]) => <a key={p} href={"#" + p} className={r === p ? "on" : ""}>{t}</a>)}
        </nav>
      </div></header>
      <main>{page}</main>
      <footer className="foot">© २०२७ मराठी कॅलेंडर · माहिती केवळ संदर्भासाठी; महत्त्वाच्या निर्णयांसाठी पंचांग/कालनिर्णयाशी पडताळा करा. · आवृत्ती {__BUILD__}</footer>
    </>
  );
}
