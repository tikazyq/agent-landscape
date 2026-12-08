import { useState } from "react";
import { t } from "../shared";

const survey = "https://survey.stackoverflow.co/2026";
const scion = "https://github.com/GoogleCloudPlatform/scion";
const stripe = "https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations";
const asri = "https://agent-sciences.org/blog/ams/";
const release = "https://github.com/pingdotgg/t3code/releases/tag/v0.1.13";
const orgMethodsReport = "https://hayek.onsager.ai/2026-12/org-management-methods-inventory-public/";

const march = [
  { id: "P1", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["ACP as a universal agent connector", "ACP 成为通用智能体接口"],
    verdict: ["Registries and adapters broaden transport, while integrated workbenches differentiate through isolation, permissions, review, queues, and recovery.", "目录和适配器拓宽了传输选择，集成工作台则通过隔离、权限、审查、队列和恢复能力形成差异。"],
    sources: [["ACP Registry", "https://agentclientprotocol.com/get-started/registry"], ["T3 Code ACP guide", "https://github.com/pingdotgg/t3code/blob/v0.1.13/docs/user/providers-acp.md"]] },
  { id: "P2", grade: "early", horizon: ["2027 · consumers by 2028", "2027 年 · 消费端到 2028 年"],
    title: ["A2UI displaces separate mobile builds", "A2UI 取代单独开发的移动应用"],
    verdict: ["A2UI 1.0 shipped in November. Whether it replaces separate mobile builds remains open.", "A2UI 1.0 已于 11 月发布，能否取代单独开发的移动应用仍待验证。"],
    sources: [["Google A2UI 1.0", "https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/"]] },
  { id: "P3", grade: "early", horizon: ["2028+", "2028 年及以后"],
    title: ["Terminals become agent-to-agent interfaces", "终端变成 Agent 之间的接口"],
    verdict: ["Headless runs grew alongside interactive terminals.", "无界面运行有所增长，交互式终端仍在使用。"],
    sources: [["Scion", scion], ["Stripe", stripe]] },
  { id: "P4", grade: "early", horizon: ["H2 2026", "2026 年下半年"],
    title: ["Prompting becomes a baseline skill", "写提示词成为基本功"],
    verdict: ["Daily use of coding assistants measures adoption, not whether prompting has become an ordinary skill; H2 2026 is not over.", "编程助手的日常使用率衡量的是采用情况，不是提示词是否已成为日常技能；2026 年下半年尚未结束。"],
    sources: [["Stack Overflow", survey + "/ai"], ["ASRI", asri]] },
  { id: "P5", grade: "early", horizon: ["2027", "2027 年"],
    title: ["One architect directs a much larger team", "一名架构师带领规模大得多的团队"],
    verdict: ["One team recorded 133 merged pull requests across eight repositories in 24 hours. With no matched human baseline, this shows parallel throughput, not a 100× productivity gain.", "一个团队在 24 小时内跨 8 个代码仓库合并了 133 个拉取请求。没有匹配的人类基线，因此这说明并行吞吐量确实发生，不能证明生产力提升了 100 倍。"] },
  { id: "P6", grade: "early", horizon: ["2028+", "2028 年及以后"],
    title: ["Software engineering splits into two careers", "软件工程分化为两条职业路径"],
    verdict: ["Agent infrastructure is a specialty. A broader split in the job market remains unmeasured.", "Agent 基础设施已成为一个专业方向，更广泛的职业分化尚无数据。"],
    sources: [["Stack Overflow", survey + "/work"]] },
  { id: "P7", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["Team structure follows autonomy", "团队结构随自主程度变化"],
    verdict: ["A higher-autonomy fleet changed its roles and review rules. Full autopilot remains uncommon in surveyed workflows.", "一支自主程度较高的 Agent 团队调整了分工和审查规则。调查显示，全自动工作流仍不常见。"],
    internal: true, sources: [["Stack Overflow", survey]] },
  { id: "P8", grade: "partly", horizon: ["2027", "2027 年"],
    title: ["Agent spend gets its own budget", "智能体支出单独列预算"],
    verdict: ["FinOps reports broad AI spend, not agent-specific budgets: 98% of 1,192 respondents managed AI spend. Daily caps are one team’s practice (n=1).", "FinOps 统计的是一般 AI 支出，不是智能体专属预算：1,192 名受访者中 98% 正在管理 AI 支出。日常额度只是一个团队的做法（n=1）。"],
    sources: [["FinOps Foundation 2026", "https://data.finops.org/"]] },
  { id: "P9", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["Standalone AI editors cede their advantage", "独立 AI 编辑器让出原有优势"],
    verdict: ["Cursor → Grok Build. Windsurf → Devin Desktop. Both became integrated workbenches. March expected ACP to shift the advantage back to established editors.", "Cursor 转为 Grok Build，Windsurf 转为 Devin Desktop，两者都演变为集成式工作台。3 月预测的是传统编辑器会借 ACP 重新占优。"],
    sources: [["Cursor", "https://cursor.com/blog"], ["Grok Build", "https://grok.com/product/build"], ["Devin Desktop", "https://docs.devin.ai/desktop/changelog"]] },
  { id: "P10", grade: "early", horizon: ["2027", "2027 年"],
    title: ["Agent marketplaces emerge", "Agent 市场逐渐出现"],
    verdict: ["Discovery and payment rails exist, but portable identity, delegated consent, reputation, service levels, and failure recourse remain immature.", "发现和支付通道已有进展，但可移植身份、委托授权、信誉、服务承诺和失败追责仍不成熟。"],
    sources: [["MIT NandaIndex", "https://www.media.mit.edu/articles/nandaindex-making-ai-agents-discoverable-without-owning-a-domain/"], ["IETF WIMSE", "https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/"]] },
  { id: "P11", grade: "early", horizon: ["2027", "2027 年"],
    title: ["Coding becomes as universal as driving", "编程像开车一样普及"],
    verdict: ["Prototyping is easier. Running and maintaining production software still requires specialist judgment.", "做原型更容易了，生产部署与维护仍需要专业判断。"],
    sources: [["Stack Overflow", survey + "/ai/data"]] },
  { id: "P12", grade: "early", horizon: ["2028+", "2028 年及以后"],
    title: ["Always-on agents blur work hours", "全天运行的 Agent 模糊了工作时间"],
    verdict: ["One team’s interactions show an after-hours mechanism, not an industry-wide labor shift; the 2028+ horizon has not arrived.", "一个团队的互动记录说明了非工作时间机制，并不能证明整个行业的劳动力变化；2028 年及以后的期限尚未到。"],
    internal: true },
];

const blog = [
  { id: "B1", date: "2026-04-21", grade: "early", horizon: ["2027 delivery · next decade for value", "2027 年看交付 · 未来十年看价值"],
    title: ["Delivery infrastructure captures value", "交付基础设施获得更多价值"],
    verdict: ["Factories invest in repeatable environments and CI. The share of value they capture takes longer to measure.", "软件工厂已投入建设可复用环境与 CI。它们能获得多少价值仍需时间验证。"],
    post: "ai-last-mile-infrastructure", postTitle: ["The Last Mile of AI Is Infrastructure, Not Intelligence", "AI 的最后一公里，不是智能，是基础设施"],
    sources: [["Stripe", stripe]] },
  { id: "B2", date: "2026-04-21", grade: "partly", horizon: ["Emerging in 2026", "2026 年开始出现"],
    title: ["Reliability engineers shift toward agent platforms", "可靠性工程师转向 Agent 平台"],
    verdict: ["Agent runtime reliability tools, evaluations, and safeguards are entering production; staffing trends remain unmeasured.", "智能体运行时可靠性工具、评估和护栏已开始进入生产环境；人员配置趋势仍未测量。"],
    post: "ai-last-mile-infrastructure", postTitle: ["The Last Mile of AI Is Infrastructure, Not Intelligence", "AI 的最后一公里，不是智能，是基础设施"],
    sources: [["Scion", scion], ["Stack Overflow", survey + "/ai/data"]] },
  { id: "B3", date: "2026-05-12", grade: "right", horizon: ["Once operations are delegated", "委派运营之后"],
    title: ["Independent review catches silent bugs", "独立复查发现悄无声息的缺陷"],
    verdict: ["This is an existential mechanism claim: a production audit found defects after routine automated checks passed.", "这是关于机制确实存在的判断：生产审计在常规自动检查通过后发现了缺陷。"],
    post: "vsm-cybernetics-system-organization", postTitle: ["Cybernetics and AI Agents: A Forgotten Old Language", "控制论与 AI 智能体：那门被遗忘的旧语言"],
    sources: [["ASRI", asri]], report: ["Human org-management methods our agent team already runs", "Agent 团队已运行的人类组织管理方法（英文报告）", orgMethodsReport] },
  { id: "B4", date: "2026-07-27", grade: "partly", horizon: ["At fleet scale", "达到团队规模后"],
    title: ["Serial human attention caps parallel fleets", "人的注意力限制 Agent 并行规模"],
    verdict: ["One team’s p90 request-to-start logs show a coordination queue. The role populations differ, so this is a queue contrast, not a like-for-like comparison or industry-wide estimate.", "一个团队的 p90 请求到启动记录显示协调队列存在。两个角色的请求群体不同，因此这是队列对照，不是同类工作比较，也不代表整个行业。"],
    post: "cheap-code-scarce-attention", postTitle: ["Cheap Code, Scarce Attention", "便宜的是代码，贵的是注意力"] },
  { id: "B5", date: "2026-01-24", grade: "partly", horizon: ["2025–26", "2025–26 年"],
    title: ["Reliability anchors agent engineering", "可靠性成为智能体工程核心"],
    verdict: ["MAST documents recurring specification, alignment, and verification failures. Kim et al. report 17.2× error amplification for independent agents versus 4.4× with centralized coordination; effects depend on task parallelism. The ASRI study is suggestive, not controlled cost-matched proof.", "MAST 记录了规格、对齐和验证方面反复出现的失败。Kim 等报告独立智能体错误放大为 17.2 倍，集中协调为 4.4 倍；效果取决于任务能否并行。ASRI 研究有启发性，但不是成本匹配的受控证明。"],
    post: "ai-agents-engineering", postTitle: ["AI Agents: Engineering Over Intelligence", "AI 智能体：工程高于智能"],
    sources: [["MAST", "https://arxiv.org/abs/2503.13657"], ["Kim et al.", "https://doi.org/10.1038/s42256-026-01268-y"], ["ASRI", asri]] },
  { id: "B6", date: "2026-11-17", grade: "early", horizon: ["After a stable API ships", "稳定版 API 发布后"],
    title: ["A versioned extension API gives T3 Code a durable advantage", "版本化扩展 API 为 T3 Code 提供长期优势"],
    verdict: ["The stable release still has no formal versioned extension API to test.", "稳定版尚未提供可用于验证的正式版本化扩展 API。"],
    post: "t3-code-the-vs-code-of-the-ai-agent-era", postTitle: ["T3 Code: The VS Code of the AI Agent Era?", "T3 Code：AI Agent 时代的 VS Code？"],
    sources: [["T3 Code", release]] },
];

const grades = {
  right: { label: ["Right", "猜对"], color: "var(--green)" },
  partly: { label: ["Partly right", "部分猜对"], color: "var(--amber)" },
  wrong: { label: ["Wrong", "猜错"], color: "var(--rose)" },
  early: { label: ["Too early", "还太早"], color: "var(--purple)" },
};

const entries = [...march, ...blog];
const ordered = entries;
const counts = (bets, grade) => bets.filter(bet => bet.grade === grade).length;

export default function Tracker({ lang }) {
  const [filter, setFilter] = useState("all");
  const locale = lang === "zh" ? 1 : 0;
  const filters = { all: ["All", "全部"], right: grades.right.label, partly: grades.partly.label, wrong: grades.wrong.label, early: grades.early.label, blog: ["Blog bets", "博客判断"] };
  const filtered = ordered.filter(bet => filter === "all" || (filter === "blog" ? blog.includes(bet) : bet.grade === filter));
  const dateFormat = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <>
      <p className="section-note">{t({ en: "All 18 claims · one rubric for March predictions and blog bets", zh: "共 18 项判断 · 三月预测与博客判断采用同一评分标准" }, lang)}</p>
      <p className="section-note">{t({ en: "Right: the stated threshold is met by its horizon and evidence covers the claimed population. Partly right: a material component is demonstrated, but scope, magnitude, or mechanism differs. Wrong: adequate evidence contradicts the central claim or misses its threshold. Too early: the horizon has not elapsed or the outcome is not measurable; suggestive proxies do not count.", zh: "猜对：在原定期限内达到明确门槛，且证据覆盖所声称的群体。部分猜对：重要组成部分已有证据，但范围、程度或机制与原判断不同。猜错：充分证据与核心判断矛盾，或未达到其门槛。还太早：期限未到或结果尚不可测；暗示性代理指标不计分。" }, lang)}</p>
      <div className="score-totals">
        {Object.entries(grades).map(([key, { label, color }]) => (
          <div className="score-total" key={key} style={{ "--accent": color }}>
            <strong>{counts(entries, key)}</strong>{label[locale]}
          </div>
        ))}
      </div>
      <p className="section-note">{t({ en: "March predictions (12)", zh: "三月预测（12 项）" }, lang)} · {lang === "zh" ? "0 猜对 · 4 部分猜对 · 0 猜错 · 8 还太早" : "0 Right · 4 Partly right · 0 Wrong · 8 Too early"}</p>
      <p className="section-note">{t({ en: "Blog bets (6)", zh: "博客判断（6 项）" }, lang)} · 1 {grades.right.label[locale]} · 3 {grades.partly.label[locale]} · 0 {grades.wrong.label[locale]} · 2 {grades.early.label[locale]}</p>
      <div className="pill-row score-filters" role="group" aria-label={t({ en: "Filter predictions", zh: "筛选预测" }, lang)}>
        {Object.entries(filters).map(([key, label]) => (
          <button type="button" className="pill" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label[locale]}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {filtered.map(bet => {
          const { label, color } = grades[bet.grade];
          const date = bet.date ?? "2026-03-20";
          return (
            <article className="refresh-card" key={bet.id} style={{ "--accent": color }}>
              <div className="pill-row card-meta">
                {bet.date ? t({ en: "Blog bet", zh: "博客判断" }, lang) : t({ en: "March prediction", zh: "三月预测" }, lang)}
                <span className="pill status">{label[locale]}</span>
              </div>
              <h3>{bet.title[locale]}</h3>
              <p className="card-meta"><time dateTime={date}>{dateFormat.format(new Date(date))}</time> · {bet.horizon[locale]}</p>
              <p>{bet.verdict[locale]}</p>
              <div className="evidence">
                {bet.report && (
                  <a href={bet.report[2]} target="_blank" rel="noopener noreferrer">
                    {t({ en: "[Measured internally]", zh: "[内部实测]" }, lang)} {bet.report[locale]}
                  </a>
                )}
                {bet.sources?.map(([name, href]) => (
                  <a key={href} href={href}>{t({ en: "[Public source]", zh: "[公开来源]" }, lang)} {name}</a>
                ))}
                {bet.post && (
                  <a className="blog-post-link" href={`https://www.marvinzhang.dev${lang === "zh" ? "/zh" : ""}/blog/${bet.post}`} target="_blank" rel="noopener noreferrer">
                    {t({ en: `Read the blog post: ${bet.postTitle[0]}`, zh: `阅读博客原文：${bet.postTitle[1]}` }, lang)}
                  </a>
                )}
                {bet.internal && <span>{t({ en: "[Measured internally]", zh: "[内部实测]" }, lang)}</span>}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
