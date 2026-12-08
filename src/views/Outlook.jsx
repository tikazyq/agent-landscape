import { t } from "../shared";

const forecasts = [
  {
    title: { en: "Multi-agent workbenches become the main screen", zh: "多智能体工作台成为主要界面" },
    description: { en: "People who run several agents will favor workbenches that are extensible and let them control how jobs run.", zh: "经常同时运行多个智能体的人，会偏好可扩展且能管理任务执行方式的工作台。" },
    check: { en: "At least half of surveyed weekly users who run three or more concurrent sessions name a workbench as their main interface. Audit leading products for stable extensions and native controls for sessions, permissions, and delegation. Comparable retention from a leading ACP-only product would weaken the explanation.", zh: "在每周使用三个及以上并发会话的受访者中，至少一半把工作台作为主要界面。检查头部产品是否提供稳定扩展，以及会话、权限和委派的原生控制。如果只提供 ACP 的领先产品也有相近留存率，就会削弱这个解释。" }, confidence: "75%",
  },
  {
    title: { en: "Review gets easier and interruptions fall", zh: "审查更容易，打扰更少" },
    description: { en: "When code is already waiting for a decision, faster generation has limited effect. Better checks and fewer interruptions should improve delivery.", zh: "代码已经在等人决定时，生成速度再快帮助有限。更好的检查和更少打扰应能改善交付。" },
    check: { en: "In at least two comparable deployments, isolated CI, quiet hours, or independent review improve review time, rework, or off-hours approvals more than a token-speed upgrade. Compare shipped output and error rates too.", zh: "至少在两个可比较的部署中，隔离 CI、安静时段或独立审查对审查时长、返工或非工作时间审批的改善，大于单纯提升 token 速度的效果。也比较交付结果和错误率。" }, confidence: "80%",
  },
  {
    title: { en: "Teams can swap agent execution environments", zh: "团队可以替换智能体执行环境" },
    description: { en: "The same job should run on different isolated backends and return equivalent files and results.", zh: "同一任务应能在不同隔离后端运行，并交回等价的文件和结果。" },
    check: { en: "Find three named production teams running the same job definition on two execution backends and producing equivalent environments and results.", zh: "找到三支具名生产团队，让同一任务定义在两种执行后端运行，并产出等价环境与结果。" }, confidence: "75%",
  },
  {
    title: { en: "Agent-built interfaces appear first in work apps", zh: "智能体生成的界面先进入工作应用" },
    description: { en: "Forms, charts, and approval controls should land in internal dashboards and chat before standalone consumer apps.", zh: "表单、图表和审批控件应先进入内部看板和聊天，再进入独立消费应用。" },
    check: { en: "Find at least five dated public production cases replacing dashboards or chat interfaces, and fewer qualifying standalone consumer apps. Count A2UI and MCP Apps separately.", zh: "找到至少五个有日期的公开生产案例，证明看板或聊天界面被替代，且符合条件的独立消费应用更少。分别统计 A2UI 和 MCP Apps。" }, confidence: "65%",
  },
  {
    title: { en: "Company catalogs spread faster than open marketplaces", zh: "公司目录比开放市场普及更快" },
    description: { en: "An approved internal catalog is easier to deploy than a cross-company market with portable authority and revocation.", zh: "部署获批的内部目录，比建立具备可移植授权与撤销机制的跨公司市场容易。" },
    check: { en: "Compare named production deployments of private catalogs with open markets that sustain third-party transactions; inspect portable delegated identity, consent, revocation, and independent operators.", zh: "比较具名生产环境中的私有目录与持续产生第三方交易的开放市场；检查可移植的委托身份、授权同意、撤销和独立运营方参与。" }, confidence: "80%",
  },
];

export default function Outlook({ lang }) {
  return (
    <section className="refresh-section" aria-labelledby="outlook-title">
      <h2 id="outlook-title">{t({ en: "Five bets for December 2027", zh: "给 2027 年 12 月的五个判断" }, lang)}</h2>
      <p className="section-note">{t({ en: "Checks due December 4, 2027", zh: "2027 年 12 月 4 日核对" }, lang)}</p>
      <div className="card-grid">
        {forecasts.map(({ title, description, check, confidence }, index) => (
          <article className="refresh-card" key={title.en} style={{ "--accent": index % 2 ? "var(--cyan)" : "var(--blue)" }}>
            <p className="card-meta">{confidence}</p>
            <h3>{t(title, lang)}</h3>
            <p>{t(description, lang)}</p>
            <p><strong>{t({ en: "How we’ll check", zh: "核对方式" }, lang)}</strong> · {t(check, lang)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
