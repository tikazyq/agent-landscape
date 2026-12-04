import { t } from "../shared";

export default function AutonomyMarker({ lang }) {
  return (
    <div className="spectrum">
      <strong>{t({ en: "WE ARE HERE", zh: "当前位置" }, lang)}</strong>
      <div aria-hidden="true">
        <div className="spectrum-track">
          <span className="spectrum-range december-mainstream" />
          <span className="spectrum-range december-frontier" />
          <span className="spectrum-point march-mainstream" />
          <span className="spectrum-point march-frontier" />
        </div>
        <div className="spectrum-levels">{["L1", "L2", "L3", "L4", "L5"].map(level => <span key={level}>{level}</span>)}</div>
      </div>
      <p>{t({ en: "Mar 2026 baseline: mainstream L2 · frontier L3", zh: "2026 年 3 月基线：主流 L2 · 前沿 L3" }, lang)}</p>
      <p>{t({ en: "Dec 2026: mainstream L2–L3 · frontier L3–L4", zh: "2026 年 12 月：主流 L2–L3 · 前沿 L3–L4" }, lang)}</p>
      <p>
        {t({ en: "63% of surveyed technologists rarely or never use full autopilot.", zh: "63% 的受访技术从业者很少或从不使用全自动模式。" }, lang)}
        {" "}<a href="https://survey.stackoverflow.co/2026">{t({ en: "Stack Overflow 2026", zh: "Stack Overflow 2026 年调查" }, lang)}</a>
      </p>
    </div>
  );
}
