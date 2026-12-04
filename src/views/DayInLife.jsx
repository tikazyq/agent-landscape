import { t } from "../shared";

const timeline = [
  {
    time: "08:30", level: "L3–L4",
    title: { en: "Check the overnight queue on your phone", zh: "用手机查看夜间任务队列" },
    detail: { en: "Background agents return a summary, source diff, CI status and reviewer findings. Approve a bounded change from the phone when the evidence is clear. Open the full diff at your desk for an ambiguous change.", zh: "后台 Agent 提交摘要、代码差异、CI 状态和审查结果。证据充分且变更范围明确时，可以在手机上审批；有疑问的变更留到电脑上看完整差异。" },
  },
  {
    time: "09:30", level: "L2–L3",
    title: { en: "Pair on design and delegate bounded work", zh: "结对确定设计，再委派范围明确的任务" },
    detail: { en: "Set the interface and acceptance criteria in the editor. Dispatch independent implementation jobs from the workbench. Each starts in a clean environment with its own limits and returns a diff for review.", zh: "在编辑器中确定接口与验收标准，再从工作台派发互不依赖的实现任务。每项任务在干净的环境中按各自的限制执行，最后交回差异供审查。" },
  },
  {
    time: "15:00", level: "L3–L4",
    title: { en: "Review in batches", zh: "集中处理审查" },
    detail: { en: "Reviewers inspect completed jobs with read-only access. The workbench groups ordinary decisions into one queue. Publication and production changes wait for explicit approval.", zh: "审查者以只读权限检查已完成的任务。工作台将常规决策归入同一个队列。对外发布和生产变更需要明确批准。" },
  },
  {
    time: "18:00", level: "L4",
    title: { en: "Keep the fleet running through quiet hours", zh: "免打扰时段内，后台任务继续运行" },
    detail: { en: "Schedule approved jobs to run in sandboxes. Hold routine notifications for the morning and page only for predefined urgent failures. Blocked jobs wait with their evidence attached.", zh: "安排已获批准的任务在沙箱中运行。常规通知留到早上，只有预先定义的紧急故障才立即告警。受阻任务附上证据等待处理。" },
  },
];

export default function DayInLife({ lang }) {
  return (
    <>
      <p className="section-note">{t({ en: "Illustrative day for a developer running a background agent fleet.", zh: "示例：一位使用后台 Agent 团队的开发者的一天。" }, lang)}</p>
      <div className="card-grid">
        {timeline.map(({ time, level, title, detail }) => (
          <article className="refresh-card" key={time}>
            <p className="card-meta"><time dateTime={time}>{time}</time> · {level}</p>
            <h3>{t(title, lang)}</h3>
            <p>{t(detail, lang)}</p>
          </article>
        ))}
      </div>
      <p className="evidence">
        {t({
          en: "In one fleet, 34% of owner interactions happened outside work hours. [Measured internally]",
          zh: "在一支 Agent 团队中，34% 的负责人交互发生在工作时间之外。[内部实测]",
        }, lang)}
      </p>
    </>
  );
}
