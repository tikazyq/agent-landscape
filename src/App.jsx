import { useEffect, useState } from "react";
import { LangToggle, ShareButton, ThemeToggle, t, useWidth } from "./shared";
import Landscape from "./views/Landscape";
import Progression from "./views/Progression";
import Examples from "./views/Examples";
import DayInLife from "./views/DayInLife";
import ToolEcosystem from "./views/ToolEcosystem";
import Insights from "./views/Insights";
import Inversion from "./views/Inversion";
import Predictions from "./views/Predictions";
import Outlook from "./views/Outlook";
import Security from "./views/Security";
import Assessment from "./views/Assessment";

const modes = {
  what: {
    label: { en: "WHAT", zh: "现状" },
    views: [
      { id: "landscape", label: { en: "Landscape", zh: "全景" }, Component: Landscape },
      { id: "progression", label: { en: "Progression", zh: "递进" }, Component: Progression },
      { id: "examples", label: { en: "Examples", zh: "示例" }, Component: Examples },
      { id: "dayinlife", label: { en: "Day in Life", zh: "日常" }, Component: DayInLife },
      { id: "tools", label: { en: "Tools", zh: "工具" }, Component: ToolEcosystem },
      { id: "assessment", label: { en: "Assessment", zh: "自评与指南" }, Component: Assessment },
    ],
  },
  why: {
    label: { en: "WHY", zh: "观点" },
    views: [
      { id: "predictions", label: { en: "Scorecard", zh: "预测成绩单" }, Component: DecemberRefresh },
      { id: "outlook", label: { en: "2027 Outlook", zh: "2027 年展望" }, Component: Outlook },
      { id: "insights", label: { en: "Insights", zh: "观点" }, Component: Insights },
      { id: "inversion", label: { en: "Inversion", zh: "反转" }, Component: Inversion },
      { id: "security", label: { en: "Security", zh: "安全" }, Component: Security },
    ],
  },
};

const title = { en: "AI Agent Landscape", zh: "AI Agent 全景" };
const description = {
  en: "From protocols to workbenches. What changed since March, and how the predictions held up.",
  zh: "从协议到工作台。看看 3 月以来发生了哪些变化，当时的预测应验了多少。",
};

function DecemberRefresh({ lang }) {
  return (
    <>
      <Predictions lang={lang} />
      <Landscape lang={lang} summary />
      <Outlook lang={lang} />
    </>
  );
}

function Dates({ lang }) {
  return (
    <div className="pill-row">
      <span className="pill updated">{t({ en: "Updated Dec 2026", zh: "2026 年 12 月更新" }, lang)}</span>
      <span className="pill">{t({ en: "Originally Mar 2026", zh: "初版 2026 年 3 月" }, lang)}</span>
    </div>
  );
}

function MarchArticle({ lang }) {
  const locale = lang === "zh" ? "/zh" : "";
  return (
    <a href={`https://www.marvinzhang.dev${locale}/blog/agent-landscape`} target="_blank" rel="noopener noreferrer">
      {t({ en: "Read the original March post", zh: "阅读 3 月原文" }, lang)}
    </a>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh");
  const [mode, setMode] = useState("why");
  const [tabs, setTabs] = useState({ what: "landscape", why: "predictions" });
  const mobile = useWidth() < 640;
  const { views } = modes[mode];
  const activeView = views.find(view => view.id === tabs[mode]);
  const { Component } = activeView;
  const standalone = ["predictions", "outlook", "landscape"].includes(activeView.id);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-toolbar">
          <div className="app-controls">
            <LangToggle lang={lang} setLang={setLang} />
            <ThemeToggle lang={lang} />
            <ShareButton lang={lang} mobile={mobile} title={t(title, lang)} subtitle={t(description, lang)} />
          </div>
          <div className="app-controls" role="group" aria-label={t({ en: "Site sections", zh: "网站栏目" }, lang)}>
            {Object.entries(modes).map(([id, entry]) => (
              <button className="pill" type="button" key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>
                {t(entry.label, lang)}
              </button>
            ))}
          </div>
        </div>
        <Dates lang={lang} />
        <h1>{t(title, lang)}</h1>
        <p>{t(description, lang)}</p>
        <MarchArticle lang={lang} />
        <nav className="pill-row" aria-label={t(modes[mode].label, lang)}>
          {views.map(({ id, label }) => (
            <button className="pill" type="button" key={id} aria-pressed={activeView.id === id} onClick={() => setTabs({ ...tabs, [mode]: id })}>
              {t(label, lang)}
            </button>
          ))}
        </nav>
      </header>
      <main key={activeView.id}>
        {standalone ? <Component lang={lang} /> : (
          <section className="refresh-section legacy-view">
            <h2>{t(activeView.label, lang)}</h2>
            <Component lang={lang} />
          </section>
        )}
      </main>
      <footer className="site-footer">
        <MarchArticle lang={lang} />
        <Dates lang={lang} />
      </footer>
    </div>
  );
}
