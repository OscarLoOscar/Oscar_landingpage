export default function Profile() {
  return (
    <section className="profile section-pad" id="profile" aria-labelledby="profile-heading">
      <div className="section-shell">
        <div className="section-intro">
          <p className="label">Practical outcomes</p>
          <h2 id="profile-heading" className="section-title">由實際問題，<br />做到有依據嘅成果。</h2>
          <p className="section-lead">由範圍規劃、測試到發佈後維護，交付有清楚步驟。</p>
        </div>
        <div className="results-grid">
          <article className="result"><p className="result__value">01</p><h3>範圍與里程碑</h3><p>界定操作流程、資料邊界同驗收條件；規劃里程碑，追蹤風險、依賴及待處理問題。</p></article>
          <article className="result"><p className="result__value">02</p><h3>測試與發佈</h3><p>以自動化測試、build 同 release checks 驗證改動，連同文件交付。</p></article>
          <article className="result"><p className="result__value">03</p><h3>監察與還原</h3><p>會計平台設日常備份、每週還原演練及每 15 分鐘健康監察。</p></article>
        </div>
      </div>
    </section>
  );
}
