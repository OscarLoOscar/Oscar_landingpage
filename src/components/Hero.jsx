import { useEffect, useRef } from "react";
import { assetUrl } from "../utils/assetUrl";
import "../../css/money-gun.css";

const VALUES = [
  { label: "公司資料分隔", category: "DATA ISOLATION" },
  { label: "規則優先處理", category: "RULES FIRST" },
  { label: "AI 結果覆核", category: "HUMAN REVIEW" },
  { label: "測試再交付", category: "RELEASE CHECKS" },
  { label: "上線持續維護", category: "OPERATIONS" },
];

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup;
    import(/* @vite-ignore */ assetUrl("assets/money-gun/hero.js"))
      .then(({ mountHero }) => {
        if (!disposed) cleanup = mountHero(root.current);
      })
      .catch(() => {
        if (!disposed) {
          root.current.querySelector("#status").textContent =
            "作品槍未能載入，請檢查網絡後重新整理。";
        }
      });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <header className="money-hero" id="top" ref={root}>
      <div className="navigation">
        <a className="logo" href="#top" aria-label="This is Oscar 首頁">This is Oscar®</a>
        <nav aria-label="主要導覽">
          <a id="work-link" href="#projects">產品案例</a>
          <a href="#courses">AI 教學</a>
          <a href="#about">關於</a>
          <a href="https://www.instagram.com/innotrendedu/" target="_blank" rel="noopener noreferrer">聯絡</a>
          <a href="https://github.com/OscarLoOscar" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/in/oscar-lo-71a828244" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </nav>
        <a className="talk" href="https://www.instagram.com/innotrendedu/" target="_blank" rel="noopener noreferrer">
          Want To Talk? <span aria-hidden="true">↗</span>
        </a>
      </div>

      <section className="intro" aria-labelledby="hero-heading">
        <p className="eyebrow"><span aria-hidden="true">●</span> ENGINEERING · PRODUCTS · EDUCATION</p>
        <h1 id="hero-heading">Hello,<br />This is <em>Oscar.</em></h1>
        <p className="hero-positioning">由需求到上線，<br />產品由我親自交付。</p>
        <p className="roles">Backend Engineer · Product Engineer · AI Course Instructor</p>
        <p className="intro-copy">我負責需求、里程碑、後端與上線維護，<br className="desktop-break" />亦將實作經驗帶入 AI 教學。</p>
        <div className="hero-destinations">
          <a className="hero-case-link" href="#projects">查看產品案例 <span aria-hidden="true">↓</span></a>
          <a href="#courses">了解 AI 培訓 <span aria-hidden="true">↗</span></a>
        </div>
        <div className="actions">
          <button className="shoot primary" id="shoot" type="button" disabled>
            噴出價值與技能 <span aria-hidden="true">↖</span>
          </button>
          <button className="clear" id="clear" type="button">收拾乾淨 <span aria-hidden="true">↺</span></button>
          <p className="counter">已噴出 <span id="count">0</span> 張</p>
        </div>
        <p className="status" id="status" role="status">正在準備作品槍…</p>
      </section>

      <div className="gun-stage" id="gun-stage">
        <canvas id="gun-canvas" aria-hidden="true" />
        <button className="gun-hit" id="gun-hit" type="button" aria-label="按一下噴出價值判斷與技能卡，按住連發" disabled />
      </div>
      <div className="playground" id="playground" aria-label="可以抓起來甩動嘅價值與技能卡" />

      <aside className="value-overview" aria-label="五個價值判斷">
        <p>寫系統時，我會先問。</p>
        <ul>
          {VALUES.map(value => (
            <li key={value.label} data-value={value.label} data-category={value.category}>{value.label}</li>
          ))}
        </ul>
      </aside>
      <div className="hero-footer">
        <p><span className="hint-dot" aria-hidden="true" />按住槍或空白鍵，連續噴發<span className="keycap" aria-hidden="true">SPACE</span></p>
      </div>
    </header>
  );
}
