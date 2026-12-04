import { useState, useEffect, useRef, createContext, useContext, lazy, Suspense } from "react";

const SharePoster = lazy(() => import("./SharePoster"));

export function tint(color, opacity) {
  return `color-mix(in srgb, ${color} ${parseInt(opacity, 16) * 100 / 255}%, transparent)`;
}

export const C = {
  bg: "var(--bg)",
  surface: "var(--surface)",
  surfaceAlt: "var(--surface-alt)",
  border: "var(--border)",
  text: "var(--text)",
  textSub: "var(--text-sub)",
  textDim: "var(--text-dim)",
  blue: "var(--blue)",
  green: "var(--green)",
  amber: "var(--amber)",
  rose: "var(--rose)",
  purple: "var(--purple)",
  cyan: "var(--cyan)",
  blueGlow: tint("var(--blue)", "1f"),
  greenGlow: tint("var(--green)", "1f"),
  amberGlow: tint("var(--amber)", "1f"),
  purpleGlow: tint("var(--purple)", "1f"),
  cyanGlow: tint("var(--cyan)", "1f"),
};

export const mono = "var(--mono)";
export const sans = "var(--sans)";

export function ThemeToggle({ lang }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').content = next === "light" ? "#f4f7fa" : "#080a0f";
    try { localStorage.setItem("theme", next); } catch {}
    const url = new URL(window.location.href);
    if (url.searchParams.has("theme")) {
      url.searchParams.delete("theme");
      history.replaceState(null, "", url);
    }
    setTheme(next);
  }

  return (
    <button className="pill" type="button" onClick={toggleTheme} aria-pressed={theme === "light"}>
      {t({ en: "Dark / Light", zh: "深色 / 浅色" }, lang)}
    </button>
  );
}

export function useWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 960);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

const LangCtx = createContext("zh");
export const useLang = () => useContext(LangCtx);
export const LangProvider = LangCtx.Provider;
export const t = (s, lang) => (typeof s === "object" ? s[lang] : s);

export function LangToggle({ lang, setLang }) {
  return (
    <div className="app-controls">
      {[["en", "EN"], ["zh", "中文"]].map(([locale, label]) => (
        <button key={locale} type="button" className="pill" aria-pressed={lang === locale} onClick={() => setLang(locale)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function ShareButton({ lang, mobile, title, subtitle }) {
  const [showMenu, setShowMenu] = useState(false);
  const [showPoster, setShowPoster] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    if (!showMenu) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target) &&
          btnRef.current && !btnRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [showMenu]);

  const url = typeof window !== "undefined" ? window.location.href : "";
  const hasNativeShare = typeof navigator !== "undefined" && !!navigator.share;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => { setCopied(false); setShowMenu(false); }, 1500);
    } catch {}
  };

  const handleNativeShare = async () => {
    try { await navigator.share({ title: title || "AI Agent Landscape", url }); } catch {}
    setShowMenu(false);
  };

  const handlePoster = () => {
    setShowMenu(false);
    setShowPoster(true);
  };

  const handleTwitter = () => {
    const text = encodeURIComponent(title || "AI Agent Landscape");
    window.open(`https://x.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`, "_blank");
    setShowMenu(false);
  };

  const menuBtnStyle = {
    display:"flex", alignItems:"center", gap:10, width:"100%",
    background:"transparent", border:"none", padding:"9px 8px",
    cursor:"pointer", color:C.text, fontFamily:mono, fontSize:12,
    borderRadius:8, transition:"background 0.15s ease",
    textAlign:"left",
  };

  const menuItems = [
    { icon:"🖼️", label:{ en:"Share as Image", zh:"生成分享图片" }, desc:{ en:"Poster with QR code", zh:"含二维码的海报" }, action:handlePoster },
    { icon:"📋", label:{ en: copied ? "Copied!" : "Copy Link", zh: copied ? "已复制!" : "复制链接" }, desc:{ en:"Paste anywhere", zh:"粘贴到任意位置" }, action:handleCopy, highlight: copied },
    ...(hasNativeShare ? [{ icon:"📤", label:{ en:"Share via…", zh:"分享到…" }, desc:{ en:"System share sheet", zh:"系统分享面板" }, action:handleNativeShare }] : []),
    { icon:"𝕏", label:{ en:"Share on X", zh:"分享到 X (Twitter)" }, desc:{ en:"Post with link", zh:"发布推文" }, action:handleTwitter },
  ];

  return (
    <>
      <div style={{ position:"relative", display:"inline-block" }}>
        <button ref={btnRef} onClick={() => setShowMenu(v => !v)} style={{
          display:"inline-flex", alignItems:"center", gap:5,
          background: C.surface,
          color: C.textDim,
          border:`1px solid ${C.border}`,
          borderRadius:20, padding: mobile ? "5px 12px" : "6px 14px",
          cursor:"pointer", fontFamily:mono, fontSize: 15,
          fontWeight:500, transition:"all 0.15s ease",
        }}>
          <span style={{fontSize: mobile ? 11 : 13}}>↗</span>
          {t({ en: "Share", zh: "分享" }, lang)}
        </button>

        {showMenu && (
          <div ref={menuRef} style={{
            position:"absolute", top:"calc(100% + 8px)", left:0, zIndex:1000,
            background:C.surface, border:`1px solid ${C.border}`, borderRadius:12,
            padding:6, minWidth:220, boxShadow:"0 8px 32px rgba(0,0,0,0.5)",
          }}>
            {menuItems.map((item, i) => (
              <button key={i} onClick={item.action} style={{
                ...menuBtnStyle,
                color: item.highlight ? C.green : C.text,
              }}
                onMouseEnter={e => e.currentTarget.style.background = C.bg}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span style={{ fontSize:18, width:28, textAlign:"center", flexShrink:0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight:600, fontSize:12 }}>{t(item.label, lang)}</div>
                  <div style={{ fontSize:10, color:C.textDim, marginTop:1 }}>{t(item.desc, lang)}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {showPoster && (
        <Suspense fallback={null}>
          <SharePoster
            lang={lang}
            mobile={mobile}
            title={title || "AI Agent Landscape"}
            subtitle={subtitle || ""}
            onClose={() => setShowPoster(false)}
          />
        </Suspense>
      )}
    </>
  );
}

export function Tag({ children, color, mobile }) {
  return (
    <span style={{
      fontSize: mobile?8:9, color, background:tint(color,"18"), padding:"2px 6px",
      borderRadius:3, fontFamily:mono, fontWeight:600, border:`1px solid ${tint(color,"22")}`, whiteSpace:"nowrap",
    }}>{children}</span>
  );
}
