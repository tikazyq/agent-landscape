import { useState } from "react";
import { t } from "../shared";

const survey = "https://survey.stackoverflow.co/2026";
const scion = "https://github.com/GoogleCloudPlatform/scion";
const stripe = "https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations";
const asri = "https://agent-sciences.org/blog/ams/";
const release = "https://github.com/pingdotgg/t3code/releases/tag/v0.1.13";
const fleetsReport = "https://hayek.onsager.ai/2026-12/scaling-agent-fleets-10x-public/";
const orgMethodsReport = "https://hayek.onsager.ai/2026-12/org-management-methods-inventory-public/";

const march = [
  { id: "P1", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["ACP connects editors and agents", "ACP 打通编辑器与 Agent"],
    verdict: ["ACP gained wide support. Claude Code and Codex CLI still use adapters.", "ACP 已获广泛支持。Claude Code 和 Codex CLI 仍需适配器。"],
    sources: [["ACP Registry", "https://agentclientprotocol.com/get-started/registry"], ["T3 Code ACP guide", "https://github.com/pingdotgg/t3code/blob/v0.1.13/docs/user/providers-acp.md"]] },
  { id: "P2", grade: "early", horizon: ["2027 · consumers by 2028", "2027 年 · 消费端到 2028 年"],
    title: ["A2UI displaces separate mobile builds", "A2UI 取代单独开发的移动应用"],
    verdict: ["A2UI 1.0 shipped in November. Whether it replaces separate mobile builds remains open.", "A2UI 1.0 已于 11 月发布，能否取代单独开发的移动应用仍待验证。"],
    sources: [["Google A2UI 1.0", "https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/"]] },
  { id: "P3", grade: "early", horizon: ["2028+", "2028 年及以后"],
    title: ["Terminals become agent-to-agent interfaces", "终端变成 Agent 之间的接口"],
    verdict: ["Headless runs grew alongside interactive terminals.", "无界面运行有所增长，交互式终端仍在使用。"],
    sources: [["Scion", scion], ["Stripe", stripe]] },
  { id: "P4", grade: "right", horizon: ["H2 2026", "2026 年下半年"],
    title: ["Prompting becomes a baseline skill", "写提示词成为基本功"],
    verdict: ["Coding assistants are routine. Finding the right context is the harder skill.", "编程助手已进入日常流程，更难的是找到合适的上下文。"],
    sources: [["Stack Overflow", survey + "/ai"], ["ASRI", asri]] },
  { id: "P5", grade: "partly", horizon: ["2027", "2027 年"],
    title: ["One architect matches a small team's output", "一名架构师达到小团队的产出"],
    verdict: ["One fleet reached 133 merges in 24 hours while human decisions queued. There is no matched 100× comparison.", "一支 Agent 团队在 24 小时内完成了 133 次合并，同时出现人工决策排队。尚无对照数据验证 100 倍提升。"],
    report: ["Scaling agent fleets 10× without multiplying human work", "不成倍增加人工，将 Agent 团队扩展 10 倍（英文报告）", fleetsReport] },
  { id: "P6", grade: "early", horizon: ["2028+", "2028 年及以后"],
    title: ["Software engineering splits into two careers", "软件工程分化为两条职业路径"],
    verdict: ["Agent infrastructure is a specialty. A broader split in the job market remains unmeasured.", "Agent 基础设施已成为一个专业方向，更广泛的职业分化尚无数据。"],
    sources: [["Stack Overflow", survey + "/work"]] },
  { id: "P7", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["Team structure follows autonomy", "团队结构随自主程度变化"],
    verdict: ["A higher-autonomy fleet changed its roles and review rules. Full autopilot remains uncommon in surveyed workflows.", "一支自主程度较高的 Agent 团队调整了分工和审查规则。调查显示，全自动工作流仍不常见。"],
    internal: true, sources: [["Stack Overflow", survey]] },
  { id: "P8", grade: "right", horizon: ["2027", "2027 年"],
    title: ["Cost per merge, tracked daily, with budget alerts", "按日追踪单次合并成本，并配预算告警"],
    verdict: ["A fleet tracks a per-merge accounting ratio using fleet-wide spend and a narrower merge denominator.", "一支 Agent 团队按合并核算成本，使用团队总支出和较窄的合并数量口径。"],
    internal: true },
  { id: "P9", grade: "partly", horizon: ["H2 2026", "2026 年下半年"],
    title: ["AI editors lose their moat", "AI 编辑器失去原有壁垒"],
    verdict: ["Cursor → Grok Build. Windsurf → Devin Desktop. Both became integrated workbenches. March expected ACP to shift the advantage back to established editors.", "Cursor 转为 Grok Build，Windsurf 转为 Devin Desktop，两者都演变为集成式工作台。3 月预测的是传统编辑器会借 ACP 重新占优。"],
    sources: [["Cursor", "https://cursor.com/blog"], ["Grok Build", "https://grok.com/product/build"], ["Devin Desktop", "https://docs.devin.ai/desktop/changelog"]] },
  { id: "P10", grade: "partly", horizon: ["2027", "2027 年"],
    title: ["Agent marketplaces emerge", "Agent 市场逐渐出现"],
    verdict: ["Registries and payment rails exist. Portable delegated identity and consent across organizations remain early.", "注册目录和支付基础设施已经出现，跨组织的可移植委托身份和授权仍处于早期。"],
    sources: [["MIT NandaIndex", "https://www.media.mit.edu/articles/nandaindex-making-ai-agents-discoverable-without-owning-a-domain/"], ["IETF WIMSE", "https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/"]] },
  { id: "P11", grade: "partly", horizon: ["2027", "2027 年"],
    title: ["Coding becomes as universal as driving", "编程像开车一样普及"],
    verdict: ["Prototyping is easier. Running and maintaining production software still requires specialist judgment.", "做原型更容易了，生产部署与维护仍需要专业判断。"],
    sources: [["Stack Overflow", survey + "/ai/data"]] },
  { id: "P12", grade: "right", horizon: ["2028+", "2028 年及以后"],
    title: ["Always-on agents blur work hours", "全天运行的 Agent 模糊了工作时间"],
    verdict: ["With continuous work and phone approvals, 34% of owner interactions in one fleet fell outside work hours.", "在一支持续运行、支持手机审批的 Agent 团队中，34% 的负责人交互发生在工作时间之外。"],
    internal: true },
];

const blog = [
  { id: "B1", date: "2026-01-24", grade: "right", horizon: ["2025–26 inflection", "2025–26 年转折期"],
    title: ["Production reliability drives agent engineering", "生产可靠性成为 Agent 工程的重心"],
    verdict: ["With the model held fixed, changing how agents were organized improved results in specific tests.", "在特定测试中，底层模型保持不变，调整 Agent 的组织方式就改善了结果。"],
    post: "ai-agents-engineering", postTitle: ["AI Agents: Engineering Over Intelligence", "AI 智能体：工程高于智能"],
    sources: [["ASRI", asri], ["Stripe", stripe]] },
  { id: "B2", date: "2026-04-21", grade: "partly", horizon: ["2027 and the next decade", "2027 年及未来十年"],
    title: ["Delivery infrastructure captures value", "交付基础设施获得更多价值"],
    verdict: ["Factories invest in repeatable environments and CI. The share of value they capture takes longer to measure.", "软件工厂已投入建设可复用环境与 CI。它们能获得多少价值仍需时间验证。"],
    post: "ai-last-mile-infrastructure", postTitle: ["The Last Mile of AI Is Infrastructure, Not Intelligence", "AI 的最后一公里，不是智能，是基础设施"],
    sources: [["Stripe", stripe]] },
  { id: "B3", date: "2026-04-21", grade: "partly", horizon: ["Emerging in 2026", "2026 年开始出现"],
    title: ["Reliability engineers shift toward agent platforms", "可靠性工程师转向 Agent 平台"],
    verdict: ["Sandboxed runtime work is growing. Humans still oversee stateful production systems.", "沙箱运行环境受到更多关注。有状态的生产系统仍由人监督。"],
    post: "ai-last-mile-infrastructure", postTitle: ["The Last Mile of AI Is Infrastructure, Not Intelligence", "AI 的最后一公里，不是智能，是基础设施"],
    sources: [["Scion", scion], ["Stack Overflow", survey + "/ai/data"]] },
  { id: "B4", date: "2026-05-12", grade: "right", horizon: ["When operations are delegated", "委派运营之后"],
    title: ["Independent audit catches correlated errors", "独立审查能发现相关性错误"],
    verdict: ["Shared reasoning increased correlated errors in experiments. Independent review in one fleet also caught issues after green CI.", "实验发现，共用推理过程会增加相关性错误。一支 Agent 团队的独立审查也在 CI 通过后发现了问题。"],
    post: "vsm-cybernetics-system-organization", postTitle: ["Cybernetics and AI Agents: A Forgotten Old Language", "控制论与 AI 智能体：那门被遗忘的旧语言"],
    sources: [["ASRI", asri]], report: ["Human org-management methods our agent team already runs", "Agent 团队已运行的人类组织管理方法（英文报告）", orgMethodsReport] },
  { id: "B5", date: "2026-07-27", grade: "right", horizon: ["At fleet scale", "达到团队规模后"],
    title: ["Serial human attention caps parallel fleets", "人的注意力限制 Agent 并行规模"],
    verdict: ["At p90 in one fleet, coordination queued for almost seven minutes. Workers queued for seconds.", "在一支 Agent 团队中，按第 90 百分位计，协调排队接近七分钟，执行任务派发仅需几秒。"],
    post: "cheap-code-scarce-attention", postTitle: ["Cheap Code, Scarce Attention", "便宜的是代码，贵的是注意力"],
    report: ["Scaling agent fleets 10× without multiplying human work", "不成倍增加人工，将 Agent 团队扩展 10 倍（英文报告）", fleetsReport] },
  { id: "B6", date: "2026-11-17", grade: "early", horizon: ["After a stable API launches", "稳定版 API 发布后"],
    title: ["A versioned extension API gives T3 Code a durable advantage", "版本化扩展 API 为 T3 Code 提供长期优势"],
    verdict: ["The stable release still has no formal versioned extension API to test.", "稳定版尚未提供可用于验证的正式版本化扩展 API。"],
    post: "t3-code-the-vs-code-of-the-ai-agent-era", postTitle: ["T3 Code: The VS Code of the AI Agent Era?", "T3 Code：AI Agent 时代的 VS Code？"],
    sources: [["T3 Code", release]] },
];

const grades = {
  right: { label: ["Right", "正确"], color: "var(--green)" },
  partly: { label: ["Partly", "部分正确"], color: "var(--amber)" },
  wrong: { label: ["Wrong", "错误"], color: "var(--rose)" },
  early: { label: ["Too early", "尚早"], color: "var(--purple)" },
};

const editorialOrder = ["P4", "P8", "P12", "P9", "P1", "B5"];
const entries = [...march, ...blog];
const ordered = [...editorialOrder.map(id => entries.find(bet => bet.id === id)), ...entries.filter(bet => !editorialOrder.includes(bet.id))];
const counts = (bets, grade) => bets.filter(bet => bet.grade === grade).length;

export default function Tracker({ lang }) {
  const [filter, setFilter] = useState("all");
  const locale = lang === "zh" ? 1 : 0;
  const filters = { all: ["All", "全部"], right: grades.right.label, partly: grades.partly.label, early: grades.early.label, blog: ["Blog bets", "博客预测"] };
  const filtered = ordered.filter(bet => filter === "all" || (filter === "blog" ? blog.includes(bet) : bet.grade === filter));
  const blogSummary = ["right", "partly", "early"].map(grade => `${counts(blog, grade)} ${grades[grade].label[locale]}`).join(" · ");
  const dateFormat = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <>
      <p className="section-note">{t({ en: "12 predictions from March 2026", zh: "2026 年 3 月的 12 项预测" }, lang)}</p>
      <div className="score-totals">
        {Object.entries(grades).map(([key, { label, color }]) => (
          <div className="score-total" key={key} style={{ "--accent": color }}>
            <strong>{counts(march, key)}</strong>{label[locale]}
          </div>
        ))}
      </div>
      <p className="section-note">+ {blog.length} {t({ en: "Blog Bets", zh: "项博客预测" }, lang)} · {blogSummary}</p>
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
            <article className="refresh-card" key={bet.id} id={bet.id} style={{ "--accent": color }}>
              <div className="pill-row card-meta">
                {bet.date ? `${t({ en: "Blog bet", zh: "博客预测" }, lang)} · ${bet.id}` : bet.id}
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
