import { t } from "../shared";

const forecasts = [
  {
    id: "N1",
    title: { en: "Workbenches become the default for power users", zh: "工作台成为重度用户的首选" },
    description: { en: "Extension APIs and deep native harness support decide which ones stick.", zh: "扩展 API 和与 Agent 运行框架的深度原生集成，将决定用户会长期使用哪些工作台。" },
    check: { en: "Survey weekly primary interfaces for people running three or more concurrent sessions and audit leading integrations.", zh: "调查同时运行三个或更多会话的用户每周主要使用哪个界面，并审查领先产品的集成能力。" },
  },
  {
    id: "N2",
    title: { en: "Verification and attention controls outweigh raw token speed", zh: "验证与注意力管理比 Token 速度更重要" },
    description: { en: "Isolated CI, quiet hours and independent review reduce the time people spend supervising runs.", zh: "隔离的 CI、免打扰时段和独立审查可以减少人工监督耗时。" },
    check: { en: "Compare review time, rework and off-hours interruptions on comparable repos with isolated CI, quiet hours and independent review.", zh: "在可比较的仓库中，评估隔离的 CI、免打扰时段和独立审查对审查用时、返工和非工作时间打扰的影响。" },
  },
  {
    id: "N3",
    title: { en: "Isolated fleet execution becomes a commodity", zh: "Agent 团队的隔离执行成为通用能力" },
    description: { en: "Firecracker microVMs, gVisor sandboxes, Kubernetes agent-sandbox and hubs that route work to runtime brokers make this possible.", zh: "Firecracker 微虚拟机、gVisor 沙箱、Kubernetes agent-sandbox，以及通过运行时代理分配任务的控制中心，让这一点成为可能。" },
    check: { en: "Find three production factories running the same job contract across two runtime options.", zh: "找到三个投入生产的软件工厂，每个都能在两种运行环境中按同一任务约定执行工作。" },
  },
  {
    id: "N4",
    title: { en: "A2UI and MCP Apps land first in internal dashboards and chat panes", zh: "A2UI 和 MCP Apps 率先落地内部看板和聊天面板" },
    description: { en: "Internal interfaces can share catalogs and run inside managed hosts.", zh: "内部界面可以共享组件目录，并在受控宿主中运行。" },
    check: { en: "Count documented production replacements for internal views and standalone consumer apps.", zh: "分别统计有记录的生产替换案例：内部界面和独立消费应用各有多少。" },
  },
  {
    id: "N5",
    title: { en: "Private registries gain adoption faster than open marketplaces", zh: "私有注册目录的普及速度超过开放市场" },
    description: { en: "Private catalogs can use existing permissions while portable identity and consent mature.", zh: "在可移植身份和授权标准成熟之前，私有目录可以沿用组织现有的权限管理。" },
    check: { en: "Compare named deployments and open cross-company transactions with portable delegated identity and consent.", zh: "比较有公开名称的私有目录部署与开放的跨公司交易，核对后者是否具备可移植的委托身份和授权。" },
  },
];

export default function Outlook({ lang }) {
  return (
    <section className="refresh-section" aria-labelledby="outlook-title">
      <h2 id="outlook-title">{t({ en: "2027 Outlook", zh: "2027 年展望" }, lang)}</h2>
      <p className="section-note">{t({ en: "Check back in December 2027", zh: "全部预测将于 2027 年 12 月验证" }, lang)}</p>
      <div className="card-grid">
        {forecasts.map(({ id, title, description, check }, index) => (
          <article className="refresh-card" key={id} style={{ "--accent": index % 2 ? "var(--cyan)" : "var(--blue)" }}>
            <p className="card-meta">{id}</p>
            <h3>{t(title, lang)}</h3>
            <p>{t(description, lang)}</p>
            <p><strong>{t({ en: "How we’ll check", zh: "验证方式" }, lang)}</strong> · {t(check, lang)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
