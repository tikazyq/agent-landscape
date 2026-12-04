import { t } from "../shared";

export default function AutonomyMarker({ lang }) {
  return (
    <div className="spectrum">
      <strong>{t({ en: "WE ARE HERE", zh: "当前位置" }, lang)}</strong>
      <div aria-hidden="true">
        <div className="spectrum-track">
          <span className="spectrum-fill" />
          <span className="spectrum-point march" />
          <span className="spectrum-point december" />
        </div>
        <div className="spectrum-levels">{["L0", "L1", "L2", "L3", "L4", "L5"].map(level => <span key={level}>{level}</span>)}</div>
      </div>
      <p>{t({ en: "L2–L3 mainstream · L3–L4 workbenches & factories", zh: "主流处于 L2–L3 · 工作台和软件工厂处于 L3–L4" }, lang)}</p>
      <p>{t({ en: "Mar 45% → Dec 58% on the illustrated scale", zh: "示意刻度：3 月 45% → 12 月 58%" }, lang)}</p>
      <p>
        {t({ en: "63% of surveyed technologists rarely or never use full autopilot.", zh: "63% 的受访技术从业者很少或从不使用全自动模式。" }, lang)}
        {" "}<a href="https://survey.stackoverflow.co/2026">{t({ en: "Stack Overflow 2026", zh: "Stack Overflow 2026 年调查" }, lang)}</a>
      </p>
    </div>
  );
}
