const EXPERIENCE = [
  { company: "InnoTrend Education", role: "AI Course Instructor", date: "2026.06 — 現在", text: "統籌多節 AI 課程，由客戶需求、模組編排、班組時間表到教材及回饋修訂；協調企業團隊、教師、家長與學生嘅期望、時程及交付。按職位、程度同工作需要調整練習。獨立籌辦 Codex、Claude Code、Gemini、Copilot 實用班，教授任務拆解、資料查證、Vibe Coding 同人工覆核。" },
  { company: "IBM", role: "Analyst Programmer", date: "2025.04 — 2025.08", text: "參與 HKTDC 三個平台：eMP 2.0、EOP 同 MyHKTDC，改善 microservices、API 同 WhatsApp／SMS／WeChat 通知模組。將關鍵模組測試覆蓋率由約 60% 提升至 85%+，處理已識別嘅 critical SonarQube 問題，並進行 K6 測試、reCAPTCHA Enterprise 整合同 AWS 監察。" },
  { company: "Venturenix Lab", role: "Programmer", date: "2023.06 — 2025.03", text: "招聘自動化工具每週節省 10+ 小時；Spring Boot＋React Job Opening System 配合自動合約生成，減少 40% 行政處理時間。規劃 WordPress-to-Cloudways 遷移；協辦 2024 MasterCode Java Competition 嘅時程、參加者協調、物流及現場執行，並安排 junior developers 每日 LeetCode 練習及進度追蹤。" },
  { company: "Management & Service", role: "團隊管理與客戶服務", date: "2013 — 2023", text: "曾於 Enoteca、Beans Group 同 Choi Fung Hong 擔任管理及客戶服務工作，累積預算、排更、客戶拓展同日常營運經驗。呢段背景，亦影響我今日點樣理解使用者同工作流程。" },
];

export default function Experience() {
  return <section className="experience section-pad" id="experience" aria-labelledby="experience-heading"><div className="section-shell experience__layout"><div className="section-intro"><p className="label">Experience</p><h2 id="experience-heading" className="section-title">做過開發。<br />理解營運。<br /><span>亦教人實作。</span></h2><p className="section-lead">由前線管理，到企業後端，再將工程方法帶入 AI 教學。</p></div><div className="experience__timeline">{EXPERIENCE.map((item) => <article className="experience-item" key={item.company}><p className="label">{item.date}</p><h3>{item.company}</h3><p className="experience-item__role">{item.role}</p><p>{item.text}</p></article>)}</div></div></section>;
}
