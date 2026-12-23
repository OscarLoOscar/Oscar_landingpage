import { LINKS } from "../constants/links";
import "../../css/product-stories.css";

const PRODUCTS = [
  {
    id: "accounting-platform",
    name: "WhatsApp-first Accounting",
    category: "香港中小企會計平台",
    title: "由一則訊息，走到一本完整帳。",
    summary: "將出單、文件處理同雙式記帳接成一條工作流程。以單人開發者身份，由範圍規劃做到發佈及維護。",
    problem: "報價、單據、付款紀錄分散喺訊息同文件之間。平台將操作入口接到同一套會計資料，支援追溯、核對同結帳。",
    ownership: "我負責需求拆解、里程碑、TypeScript／Node.js 開發、測試、文件、發佈檢查及上線後維護，並追蹤風險與依賴。",
    layers: [
      { name: "WhatsApp 操作入口", detail: "指令路由 · 群組綁定 · 五種角色權限" },
      { name: "文件與會計引擎", detail: "OCR／付款配對 → SQLite 雙式記帳" },
      { name: "交付與日常營運", detail: "PDF／報表 · 銀行對帳 · 月結／年結" },
    ],
    capabilities: ["報價與發票", "收據與供應商單", "P&L／資產負債表", "AR／AP 帳齡", "銀行 CSV 對帳", "期間鎖定"],
    tests: "180",
    testLabel: "個自動化測試",
    validation: "TypeScript build、測試與 release checks；日常備份、每週還原演練及每 15 分鐘健康監察。",
    stack: "TypeScript · Node.js · SQLite · Baileys · Tesseract",
    href: LINKS.instagram,
    action: "查詢產品示範",
    decisions: [
      ["公司隔離", "每間公司獨立 SQLite 資料庫，配合群組綁定及角色權限，令資料範圍清晰。"],
      ["規則優先", "明確指令由 deterministic router 處理；含糊要求先交 AI，並設預算及 timeout。"],
      ["可恢復營運", "以期間鎖定保護結帳紀錄，加密 Dropbox 備份配合還原演練，檢查資料能否取回。"],
    ],
    theme: "accounting",
  },
  {
    id: "rag-assistant",
    name: "Local-first RAG Assistant",
    category: "公開參考實作 · AI Server",
    title: "搵到資料，亦睇到答案嘅依據。",
    summary: "由文件檢索到附來源嘅串流回答，連同 API key 管理一併建立。資料檢索與模型推論採用本地服務。",
    problem: "文件問答需要同時處理資料來源、使用權限同結果查證。系統將存取管理、檢索流程同回答來源連起來。",
    ownership: "我由零建立 Django 管理台與 FastAPI 服務，整合 Chroma、Ollama、查詢工具及 Docker Compose／Nginx 部署。",
    layers: [
      { name: "Django 管理台", detail: "Staff key 簽發／到期／撤銷 · 稽核記錄" },
      { name: "FastAPI 檢索服務", detail: "文件分塊 → 檢索 → Reranking" },
      { name: "Ollama 回答與工具", detail: "附來源串流回答 · 唯讀 SQLite／Excel 查詢" },
    ],
    capabilities: ["本地模型", "來源引用", "串流回答", "Key 生命週期", "登入鎖定", "唯讀查詢"],
    tests: "34",
    testLabel: "個 pytest 測試",
    validation: "檢索與聊天服務配合測試驗證；以 Docker Compose、Nginx 組織服務部署。",
    stack: "Python · FastAPI · Django · Chroma · Ollama",
    href: "https://github.com/OscarLoOscar/ai-server",
    action: "查看公開原始碼",
    decisions: [
      ["分開職責", "Django 處理管理台與 key 生命週期；FastAPI 專注檢索、聊天及串流。"],
      ["回答有來源", "檢索後再 rerank，回答附引用，方便使用者對照原文覆核。"],
      ["限制工具權限", "SQLite／Excel 工具採唯讀操作；API key 支援到期及撤銷、登入鎖定，稽核記錄排除 prompts、文件文字同 secrets。"],
    ],
    theme: "rag",
  },
];

const TOOLS = [
  { name: "Prompt Atlas", type: "Prompt 指令庫", text: "108 張卡、25 個分類，配合搜尋、來源參考同一鍵複製，方便日常使用同備課。", href: "https://oscarlooscar.github.io/new_prompt-landing-page/", action: "打開指令庫" },
  { name: "Gemini Notebook", type: "Prompt Studio", text: "將 brief、受眾同敘事架構，整理成內容大綱與簡報視覺指令。", href: "https://oscarlooscar.github.io/GoogleNotebookHTML/", action: "打開工具" },
  { name: "Cashline", type: "Vibe Coding 教學示範", text: "由需求規格建立 React 記帳工具，包含支出管理、篩選、圖表同本機示範模式。", href: "https://github.com/OscarLoOscar/vibe_coding_example", action: "查看示範原始碼" },
];

export function Resources() {
  return (
    <section className="resources section-pad" id="resources" aria-labelledby="resources-heading">
      <div className="section-shell">
        <div className="section-intro">
          <p className="label">Tools you can explore</p>
          <h2 className="section-title" id="resources-heading">先試用，再了解做法。</h2>
          <p className="section-lead">日常工具同課堂示範，打開就可以繼續探索。</p>
        </div>
        <div className="resource-grid">
          {TOOLS.map(tool => (
            <article className="resource-card" key={tool.name}>
              <p className="label">{tool.type}</p>
              <h3>{tool.name}</h3>
              <p>{tool.text}</p>
              <a className="text-link" href={tool.href} target="_blank" rel="noopener noreferrer">{tool.action} ↗</a>
            </article>
          ))}
        </div>
        <article className="migration-case" aria-labelledby="migration-heading">
          <p className="label">Additional engineering work · Next.js · React 19 · TypeScript · SQLite</p>
          <h3 id="migration-heading">aaronwai.com：由 WordPress 遷移到自主管理。</h3>
          <p>將 120 篇文章、24 個頁面重建為 Next.js App Router 網站，配合本機 SQLite CMS 同媒體服務，移除執行時對 WordPress 嘅依賴。</p>
          <dl>
            <div><dt>內容與後台</dt><dd>文章、頁面、修訂、媒體、留言、用戶、選單與分類，連同 widgets 及設定一併管理。</dd></div>
            <div><dt>安全強化</dt><dd>CSP／安全標頭、sanitize-html 白名單、SQLite rate limiting、上傳檔案格式驗證，以及稽核記錄與 email alerts。</dd></div>
            <div><dt>交付與營運</dt><dd>Stripe Checkout 與 webhook 簽章驗證、SMTP／Resend、sitemap／feeds，以及 SQLite 同上傳檔案自動備份。</dd></div>
          </dl>
          <a className="text-link" href="https://github.com/OscarLoOscar/aaronwai" target="_blank" rel="noopener noreferrer">查看遷移專案原始碼 ↗</a>
        </article>
        <details className="more-projects">
          <summary>更多工程專案與個人 AI 實作</summary>
          <div className="practice-grid">
            <article>
              <p className="label">個人實作 · OpenAI Codex</p>
              <h3>招聘研究 workflow</h3>
              <p>指導 Codex 輔助檢視 1,488 個 JobsDB 搜尋結果摘要，再打開 286 個候選廣告深入檢視，整理 CV 配對 shortlist、來源連結同 CSV 覆核記錄。</p>
              <p>評分由 AI 草擬，資格、來源同建議由人覆核；支援表格及來源連結可按要求提供。</p>
            </article>
            <article>
              <p className="label">個人實作 · Grok Bot</p>
              <h3>日常營運整理</h3>
              <p>研究、檢視來信、協助對帳、草擬週報，以及留意網站留言、登記同查詢，再將研究及營運記錄整理到 Notion。</p>
            </article>
            <article>
              <p className="label">Python · PyQt5</p>
              <h3>JobsDB Crawling System</h3>
              <p>GUI 工具支援可重複嘅招聘研究同資料擷取。</p>
              <a className="text-link" href="https://github.com/OscarLoOscar/crawl_JobsDB_v9" target="_blank" rel="noopener noreferrer">查看原始碼 ↗</a>
            </article>
            <article>
              <p className="label">JavaScript · Chrome Extension</p>
              <h3>WhatsApp 工作流程工具</h3>
              <p>為內部重複招聘訊息操作建立瀏覽器 extension。</p>
              <a className="text-link" href="https://github.com/OscarLoOscar/whatsapp_call" target="_blank" rel="noopener noreferrer">查看原始碼 ↗</a>
            </article>
            <article>
              <p className="label">Django · E-commerce</p>
              <h3>個人電商網站專案</h3>
              <p>將後端開發應用到完整電商網站專案。</p>
              <a className="text-link" href="https://github.com/OscarLoOscar/django_ecommerce" target="_blank" rel="noopener noreferrer">查看原始碼 ↗</a>
            </article>
          </div>
        </details>
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <section className="product-stories section-pad" id="projects" aria-labelledby="projects-heading">
        <div className="section-shell">
          <div className="section-intro">
            <p className="label">Selected product work</p>
            <h2 id="projects-heading" className="section-title">兩個產品，<br />由我負責到上線。</h2>
            <p className="section-lead">從需求、架構同實作，到驗證及日常營運。每個案例都交代產品點運作，同我負責嘅範圍。</p>
          </div>
          <div className="case-studies">
            {PRODUCTS.map(product => (
              <article className={`case-study case-study--${product.theme}`} id={product.id} key={product.id} aria-labelledby={`${product.id}-heading`}>
                <div className="case-study__intro">
                  <div>
                    <p className="label">{product.category} · Sole developer</p>
                    <h3 id={`${product.id}-heading`}>{product.title}</h3>
                    <p>{product.summary}</p>
                  </div>
                  <p className="case-test-count"><strong>{product.tests}</strong><span>{product.testLabel}</span><small>履歷所載 · 個人產品</small></p>
                </div>
                <div className="case-study__content">
                  <div className="case-study__story">
                    <div><h4>要解決嘅問題</h4><p>{product.problem}</p></div>
                    <div><h4>我負責嘅部分</h4><p>{product.ownership}</p></div>
                    <ul className="case-capabilities" aria-label="產品涵蓋功能">
                      {product.capabilities.map(capability => <li key={capability}>{capability}</li>)}
                    </ul>
                  </div>
                  <figure className="case-flow" aria-label={`${product.name} 功能架構示意`}>
                    <figcaption>{product.name}<span>功能架構示意</span></figcaption>
                    <ol>
                      {product.layers.map(layer => <li key={layer.name}><strong>{layer.name}</strong><span>{layer.detail}</span></li>)}
                    </ol>
                  </figure>
                </div>
                <details className="case-decisions">
                  <summary>工程取捨與原因</summary>
                  <dl>{product.decisions.map(([title, reason]) => <div key={title}><dt>{title}</dt><dd>{reason}</dd></div>)}</dl>
                </details>
                <div className="case-study__validation">
                  <h4>驗證與交付</h4>
                  <p>{product.validation}</p>
                </div>
                <footer className="case-study__footer">
                  <p>{product.stack}</p>
                  <a className="text-link" href={product.href} target="_blank" rel="noopener noreferrer">{product.action} ↗</a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
