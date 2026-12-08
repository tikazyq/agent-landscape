import { useState } from "react";
import { C, tint, mono, sans, useWidth, t, Tag } from "../shared";

import AutonomyMarker from "./AutonomyMarker";
const i18n = {
  flowTitle:{en:"Cross-Layer Data Flows",zh:"跨层数据流"},
  protoTitle:{en:"Protocol Reference",zh:"协议速查"},
};

const connLabels = [
  {en:"render / user events",zh:"渲染 / 用户事件"},
  {en:"handoff contract",zh:"handoff 契约"},
  {en:"task / tool_call",zh:"task / tool_call"},
  {en:"execute / results",zh:"执行 / 结果"},
];

const layers = [
  {id:"endpoints",title:{en:"Human Endpoints",zh:"人类终端"},sub:{en:"Interaction surfaces",zh:"交互终端"},color:C.cyan,glow:C.cyanGlow,items:[
    {name:{en:"Mobile",zh:"移动端"},icon:"📱",tag:{en:"Async control",zh:"异步控制面"},desc:{en:"Intent dispatch · Approval · Notification-driven",zh:"意图下达 · 审批 · 通知驱动"},details:{en:["Claude Code Remote Control (QR pair → phone takeover)","First-party mobile approvals and progress","A2UI → Flutter / SwiftUI / Compose","Fire-and-forget: start → background → push result","Voice input + tap approval + push notifications","Instinct: SMS, iMessage, WhatsApp and phone calls","WorkBuddy: WeChat and WeCom"],zh:["Claude Code Remote Control (QR配对→手机接续)","产品原生支持手机审批和进度查看","A2UI → Flutter / SwiftUI / Compose","Fire-and-forget: 启动→后台→推送结果","语音输入 + 触控审批 + 通知驱动","Instinct：短信、iMessage、WhatsApp 和电话","WorkBuddy：微信和企业微信"]}},
    {name:{en:"Terminal",zh:"终端"},icon:"⌨️",tag:{en:"Full dev",zh:"全功能开发"},desc:{en:"Text streaming · Pipe composition · Persistent sessions",zh:"文本流式 · 管道组合 · Session 持久化"},details:{en:["Claude Code · Gemini CLI · Aider · Codex CLI","Claude Code and Codex CLI use ACP adapters","Ratatui · Ink · Bubbletea","tmux/Mosh persistent session + Remote Control","ANSI/VT100 standard chain","CodeBuddy CLI: interactive and headless runs"],zh:["Claude Code · Gemini CLI · Aider · Codex CLI","Claude Code 和 Codex CLI 通过适配器接入 ACP","Ratatui · Ink · Bubbletea","tmux/Mosh 持久 session + Remote Control","ANSI/VT100 标准链","CodeBuddy 命令行：交互式运行和无人值守运行"]}},
    {name:{en:"IDE / Desktop",zh:"IDE / 桌面"},icon:"🖥️",tag:{en:"Rich review",zh:"富交互审查"},desc:{en:"ACP access · Generative UI · Diff review",zh:"ACP 接入 · Generative UI · Diff 审查"},details:{en:["JetBrains (ACP Registry) · Zed · VS Code","Cursor → Grok Build · Windsurf → Devin Desktop","ACP: LSP for AI agents","A2UI → React / Lit / Angular","Diff viewer · Code review · Dashboard","WorkBuddy desktop · CodeBuddy IDE and editor plugins"],zh:["JetBrains (ACP Registry) · Zed · VS Code","Cursor → Grok Build · Windsurf → Devin Desktop","ACP: LSP for AI agents","A2UI → React / Lit / Angular","Diff viewer · Code review · Dashboard","WorkBuddy 桌面端 · CodeBuddy IDE 和编辑器插件"]}},
    {name:{en:"Headless",zh:"无头端"},icon:"⚡",tag:{en:"Unattended",zh:"无人值守"},desc:{en:"CI/CD · Webhook · Bot · IoT",zh:"CI/CD · Webhook · Bot · IoT"},details:{en:["GitHub Actions + agent (ACP over TCP)","Webhook → autonomous exec → callback","Slack / Teams / Discord bot","Cron agents (24/7)","IoT / Edge endpoints"],zh:["GitHub Actions + agent (ACP over TCP)","Webhook → 自主执行 → 结果回调","Slack / Teams / Discord bot","Cron agents (24/7)","IoT / Edge endpoints"]}},
  ]},
  {id:"ui-protocol",title:{en:"Agent↔Human Protocol",zh:"Agent↔人类协议"},sub:{en:"UI protocol layer",zh:"UI 协议层"},color:C.blue,glow:C.blueGlow,items:[
    {name:{en:"ACP",zh:"ACP"},icon:"🔗",tag:{en:"JetBrains+Zed",zh:"JetBrains+Zed"},desc:{en:"Agent Client Protocol — LSP for AI Agents",zh:"Agent Client Protocol — LSP for AI Agents"},details:{en:["Editor ↔ AI agent standard interface","JSON-RPC stdio / HTTP+WS","Gemini CLI and Copilot CLI support ACP","Agent Registry: one-click install to IDE","Complements MCP: ACP→agent, MCP→tool"],zh:["编辑器 ↔ AI agent 标准接口","JSON-RPC stdio / HTTP+WS","Gemini CLI and Copilot CLI support ACP","Agent Registry: 一键安装到 IDE","与 MCP 互补: ACP 连 agent，MCP 连 tool"]}},
    {name:{en:"A2UI 1.0",zh:"A2UI 1.0"},icon:"🎨",tag:{en:"Google",zh:"Google"},desc:{en:"Declarative UI — Agent output → native render",zh:"声明式 UI — Agent 输出 → 原生渲染"},details:{en:["JSON → native components per platform","Secure: declarative data, not executable code","Web / Flutter / SwiftUI / Compose","Streaming incremental updates","A2UI 1.0 and the Flutter renderer shipped in November"],zh:["JSON → 各平台原生组件渲染","安全: 声明式数据，非可执行代码","Web / Flutter / SwiftUI / Compose","流式增量更新","A2UI 1.0 和 Flutter 渲染器已于 11 月发布"]}},
    {name:{en:"AG-UI",zh:"AG-UI"},icon:"🔄",tag:{en:"CopilotKit",zh:"CopilotKit"},desc:{en:"Agent↔Frontend event-driven bidirectional",zh:"Agent↔Frontend 事件驱动双向通信"},details:{en:["State sync · Tool call events · HITL primitives","Transport-agnostic: SSE / WS / HTTP","Adopted by Google · LangChain · AWS · MS","A2UI = what to show, AG-UI = how to sync","Shared State: bidirectional read/write"],zh:["状态同步 · Tool call 事件 · HITL 原语","传输无关: SSE / WebSocket / HTTP","Google · LangChain · AWS · MS 已采用","A2UI 描述内容，AG-UI 传输事件","Shared State 双向读写"]}},
    {name:{en:"MCP Apps",zh:"MCP Apps"},icon:"✨",tag:{en:"Pattern",zh:"模式"},desc:{en:"Tool-provided interactive views inside an MCP host",zh:"在 MCP 宿主内显示工具提供的交互界面"},details:{en:["Static: frontend owns UI (AG-UI)","Declarative: A2UI / Open-JSON-UI","Open-ended: MCP Apps","Mode adapts to device context","CopilotKit unified support"],zh:["Static: 前端掌控 (AG-UI)","Declarative: A2UI / Open-JSON-UI","Open-ended: MCP Apps","按设备上下文选模式","CopilotKit 三模式统一"]}},
  ]},
  {id:"harness",title:{en:"Agent Harness",zh:"Agent Harness"},sub:{en:"Control plane",zh:"控制面"},color:C.amber,glow:C.amberGlow,items:[
    {name:{en:"Governance",zh:"Governance"},icon:"🛡️",tag:{en:"Crosscutting",zh:"横切约束"},desc:{en:"evaluate(action,ctx,state) → Allow|Deny|Modify",zh:"evaluate(action,ctx,state) → Allow|Deny|Modify"},details:{en:["Interceptor: all actions pass through","Rule Crystallization → static rules","Budget · Rate · Safety boundaries","Handoff contract (UI-agnostic)","Deny → push approval via AG-UI","Instinct: reported Stripe Link checkout approves each merchant and amount with a one-use credential; current terms assign oversight to the user","WorkBuddy: sandboxed workspace permissions and enterprise audit logs","CodeBuddy CLI: allow, ask or deny tool actions"],zh:["拦截器: 所有 action 必经","Rule Crystallization → 静态规则","Budget · Rate · Safety 边界","handoff 契约 (不耦合 UI)","Deny → AG-UI 推审批到人类端","Instinct：已报道的 Stripe Link 结账按商户和金额逐笔授权并使用一次性凭证；现行条款将监督责任交由用户","WorkBuddy：工作区沙箱权限与企业审计日志","CodeBuddy 命令行：允许、询问或拒绝工具操作"]}},
    {name:{en:"Runtime",zh:"Runtime"},icon:"⚙️",tag:{en:"Lifecycle",zh:"生命周期"},desc:{en:"Agent Loop state machine · Session · Recovery",zh:"Agent Loop 状态机 · Session · 错误恢复"},details:{en:["Plan → Approve → Execute → Review","Session/Context isolated windows","Token budget + auto downgrade","Exponential backoff retry","Checkpoint + state persistence"],zh:["Plan → Approve → Exec → Review","Session/Context 独立窗口","Token 预算 + 自动降级","指数退避重试","断点续传 + 状态持久化"]}},
    {name:{en:"Capability",zh:"Capability"},icon:"🧩",tag:{en:"Registry",zh:"能力注册"},desc:{en:"Tool / Skill / Agent hierarchy · Typed Schema",zh:"Tool / Skill / Agent 层次 · Typed Schema"},details:{en:["Tool (atomic) → Skill (composed) → Agent (autonomous)","Pydantic / Zod typed schemas","Skill lifecycle: define→discover→load→exec→evolve","skill-evolver closed-loop repair","Skills 2.0: hot-reload + isolated context"],zh:["Tool(原子) → Skill(组合) → Agent(自主)","Pydantic / Zod schema","Skill: 定义→发现→加载→执行→进化","skill-evolver 闭环修复","Skills 2.0 热加载 + 独立上下文"]}},
    {name:{en:"Coordination",zh:"Coordination"},icon:"🔀",tag:{en:"Orchestration",zh:"编排模式"},desc:{en:"Factory / Fractal / Generative Adversarial",zh:"Factory / Fractal / GenAdv"},details:{en:["Factories dispatch background jobs from reusable templates","Fractal: DECOMPOSE→SOLVE→REUNIFY tree","Return artifacts for CI and independent verification","Convergence control · mode collapse guard","Sub-agent isolated context + aggregation","WorkBuddy: single expert or a lead that delegates to an expert team","CodeBuddy CLI: subagents and agent teams with separate contexts"],zh:["软件工厂通过可复用模板派发后台任务","Fractal: DECOMPOSE→SOLVE→REUNIFY 树形","提交产物供 CI 和独立审查验证","收敛控制 · 模式坍缩防护","子 Agent 独立上下文 + 聚合","WorkBuddy：由单个专家处理，或由负责人分派给专家团队","CodeBuddy 命令行：子 Agent 和 Agent 团队使用独立上下文"]}},
  ]},
  {id:"agent-comm",title:{en:"Agent↔Agent/Tool",zh:"Agent↔Agent/Tool"},sub:{en:"Communication layer",zh:"通信层"},color:C.green,glow:C.greenGlow,items:[
    {name:{en:"A2A",zh:"A2A"},icon:"🤝",tag:{en:"Google·LF",zh:"Google·LF"},desc:{en:"Inter-agent — delegation · discovery · mesh",zh:"Agent 间 — 委派 · 发现 · Mesh"},details:{en:["Google-led + IBM ACP(Comm) merged","Linux Foundation governance","AgentCard capability metadata","P2P task delegation + lifecycle","Private registries are emerging ahead of portable identity (IETF WIMSE drafts)"],zh:["Google + IBM ACP(Comm) 合并","Linux Foundation 治理","AgentCard 能力元数据","P2P 任务委派 + 生命周期","私有注册目录率先落地，可移植身份仍处于 IETF WIMSE 草案阶段"]}},
    {name:{en:"Trusted Person",zh:"Trusted Person"},icon:"👥",tag:{en:"Instinct",zh:"Instinct"},
      desc:{en:"Peer coordination between assistants for approved contacts",zh:"获准联系人的助手之间可以协作"},
      details:{
        en:["Instinct’s founder describes user-approved connections and relationship-specific permissions, such as access to a work calendar."],
        zh:["据 Instinct 创始人介绍，用户需要批准连接，并可按关系授权，例如允许查看工作日历。"],
      }},
    {name:{en:"MCP",zh:"MCP"},icon:"🔌",tag:{en:"Anthropic",zh:"Anthropic"},desc:{en:"Agent↔Tool — USB-C for AI",zh:"Agent↔Tool — USB-C for AI"},details:{en:["Standardized tool + data source interface","JSON-RPC · Server/Client","MCP 1.0 shipped (2026 early)","Supported by all major tools","MCP Apps: tool+UI bundled"],zh:["标准化工具 + 数据源接口","JSON-RPC · Server/Client","MCP 1.0 (2026 early)","全主流工具已支持","MCP Apps: tool+UI 打包"]}},
    {name:{en:"Agent Spec",zh:"Agent Spec"},icon:"📋",tag:{en:"Oracle",zh:"Oracle"},desc:{en:"Framework-agnostic agent definition",zh:"框架无关 Agent 定义标准"},details:{en:["Define once, run on any runtime","AG-UI + A2UI integration","Oracle + Google + CopilotKit","Reusable Agents + GenUI (2026.3)","Reduces ecosystem friction"],zh:["一次定义，多运行时执行","AG-UI + A2UI 集成","Oracle+Google+CopilotKit","Reusable Agents + GenUI","减少集成摩擦"]}},
    {name:{en:"AP2",zh:"AP2"},icon:"💳",tag:{en:"Google",zh:"Google"},desc:{en:"Agent Payment Protocol",zh:"Agent 支付授权协议"},details:{en:["Secure financial transaction protocol","Cart Mandates authorization","Scoped digital contracts","Restricted credentials (unattended)","Agentic Commerce infrastructure"],zh:["Agent 金融交易安全协议","Cart Mandates 授权","限定数字合约","受限交易凭证","Agentic Commerce 基础设施"]}},
  ]},
  {id:"execution",title:{en:"Execution Substrate",zh:"执行底座"},sub:{en:"Runtime environment",zh:"运行环境"},color:C.purple,glow:C.purpleGlow,items:[
    {name:{en:"Sandboxed Fleet Runtimes",zh:"团队沙箱运行环境"},icon:"☁️",tag:{en:"Isolated",zh:"隔离执行"},desc:{en:"Scion · E2B · Modal · Kubernetes agent-sandbox",zh:"Scion · E2B · Modal · Kubernetes agent-sandbox"},details:{en:["Isolated environments per job","Warm starts and reusable environment templates","xterm.js + WS bridge","Remote Control / ACP integration","Multi-agent parallel execution"],zh:["每个任务使用独立环境","预热启动与可复用环境模板","xterm.js + WS bridge","Remote Control / ACP 对接","多 agent 并行"]}},
    {name:{en:"Local",zh:"本地"},icon:"💻",tag:{en:"Dev env",zh:"本地环境"},desc:{en:"CLI local · File/Git direct access",zh:"CLI 本地 · 文件/Git 直接访问"},details:{en:["Claude Code / Codex / Gemini CLI","Full filesystem + Git","GPU inference (Ollama / vLLM)","tmux + hooks notifications","Remote Control bridge","CodeBuddy CLI: optional OS-level Bash sandbox"],zh:["Claude Code / Codex / Gemini CLI","文件系统 + Git","GPU 推理 (Ollama / vLLM)","tmux + hooks 通知","Remote Control 桥接","CodeBuddy 命令行：可启用操作系统级 Bash 沙箱"]}},
    {name:{en:"Hybrid",zh:"混合"},icon:"🔗",tag:{en:"Edge",zh:"混合拓扑"},desc:{en:"On-device + cloud offload",zh:"on-device + cloud offload"},details:{en:["Apple Intelligence pattern","Cloudflare Tunnel","Cloud phone containers","Gemini Nano edge inference","Offline cache + online sync"],zh:["Apple Intelligence 模式","Cloudflare Tunnel 穿透","云手机 container","Gemini Nano 边缘推理","离线缓存 + 在线同步"]}},
    {name:{en:"LLM",zh:"LLM"},icon:"🧠",tag:{en:"Inference",zh:"模型服务"},desc:{en:"Model routing · Token budget",zh:"模型路由 · Token 预算"},details:{en:["Haiku→Sonnet→Opus tiered routing","OpenAI · Gemini · Mistral","Ollama / vLLM / llama.cpp","Token budget management","Prompt caching optimization"],zh:["Haiku→Sonnet→Opus 分级路由","OpenAI · Gemini · Mistral","Ollama / vLLM / llama.cpp","Token 预算管理","Prompt caching 优化"]}},
  ]},
];

const crossFlows = [
  {label:{en:"Mobile → Cloud",zh:"Mobile → Cloud"},color:C.cyan,path:{en:"NL intent → AG-UI → Governance → Container → push",zh:"NL 意图 → AG-UI → Governance → Container → 推送"}},
  {label:{en:"IDE → Local (ACP)",zh:"IDE → Local (ACP)"},color:C.blue,path:{en:"Editor → ACP JSON-RPC → Loop → MCP → Diff",zh:"编辑器 → ACP → Agent Loop → MCP → Diff 回显"}},
  {label:{en:"Headless Mesh",zh:"Headless Mesh"},color:C.green,path:{en:"Webhook → A2A → parallel agents → aggregate → handoff on error",zh:"Webhook → A2A → 多 Agent 并行 → 聚合 → 异常 handoff"}},
];

const protocols = [
  {p:"MCP",by:"Anthropic",r:{en:"Agent↔Tool",zh:"Agent↔Tool"}},
  {p:"ACP",by:"JetBrains+Zed",r:{en:"Editor↔Agent",zh:"Editor↔Agent"}},
  {p:"A2A",by:"Google·LF",r:{en:"Agent↔Agent",zh:"Agent↔Agent"}},
  {p:"A2UI",by:"Google",r:{en:"UI spec",zh:"UI 描述"}},
  {p:"AG-UI",by:"CopilotKit",r:{en:"Agent↔Frontend",zh:"Agent↔Frontend"}},
  {p:"AP2",by:"Google",r:{en:"Agent payment",zh:"Agent 支付"}},
];

/* ═══ Sub-components ═══ */
function Card({item,color,glow,expanded,onToggle,mobile,lang}){
  return(
    <div onClick={onToggle} style={{background:expanded?`linear-gradient(135deg,${glow},${C.surface})`:C.surface,border:`1px solid ${expanded?tint(color,"55"):C.border}`,borderRadius:8,padding:mobile?"11px 12px":"12px 14px",cursor:"pointer",transition:"all 0.15s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:mobile?5:7,marginBottom:4}}>
        <span style={{fontSize:mobile?13:15}}>{item.icon}</span>
        <span style={{color:C.text,fontWeight:700,fontSize:mobile?11:13,fontFamily:mono}}>{t(item.name,lang)}</span>
        {item.tag&&<span style={{fontSize:mobile?7:8,color,background:glow,padding:"2px 5px",borderRadius:3,fontFamily:mono,fontWeight:600,marginLeft:"auto",whiteSpace:"nowrap",border:`1px solid ${tint(color,"22")}`}}>{t(item.tag,lang)}</span>}
      </div>
      <div style={{color:C.textSub,fontSize:mobile?9.5:10.5,lineHeight:1.45,fontFamily:sans}}>{t(item.desc,lang)}</div>
      {expanded&&<div style={{marginTop:8,paddingTop:8,borderTop:`1px solid ${tint(color,"22")}`}}>
        {(Array.isArray(item.details)?item.details:item.details[lang]).map((d,i)=>(
          <div key={i} style={{color:C.textSub,fontSize:mobile?9.5:10.5,lineHeight:1.6,paddingLeft:11,position:"relative",fontFamily:sans}}>
            <span style={{position:"absolute",left:0,color:tint(color,"99"),fontSize:7,top:3}}>▸</span>{d}
          </div>
        ))}
      </div>}
    </div>
  );
}

function Conn({label,color,lang}){
  return(
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",padding:"3px 0",gap:6}}>
      <div style={{height:1,width:28,background:`linear-gradient(90deg,transparent,${tint(color,"44")})`}}/>
      <span style={{color:C.textDim,fontSize:8,fontFamily:mono,whiteSpace:"nowrap"}}>▲▼ {t(label,lang)}</span>
      <div style={{height:1,width:28,background:`linear-gradient(90deg,${tint(color,"44")},transparent)`}}/>
    </div>
  );
}

const highlights = [
  {
    layer: 1, name: {en:"Human endpoints",zh:"面向人的终端"},
    title: {en:"Multi-Agent Workbenches",zh:"多 Agent 工作台"},
    text: {en:"T3 Code, Grok Build, Devin Desktop and Superset join editors and interactive terminals.",zh:"T3 Code、Grok Build、Devin Desktop 和 Superset，与编辑器和交互式终端并存。"},
  },
  {
    layer: 2, name: {en:"Agent-to-human protocols",zh:"Agent 与人交互的协议"},
    title: {en:"A2UI 1.0 and MCP Apps",zh:"A2UI 1.0 与 MCP Apps"},
    text: {en:"A2UI describes views for native renderers. MCP Apps let tools supply interactive views inside a host.",zh:"A2UI 声明由原生渲染器呈现的界面。MCP Apps 让工具在宿主中提供交互视图。"},
  },
  {
    layer: 3, name: {en:"Agent harnesses",zh:"Agent 运行框架"},
    title: {en:"Background orchestration and verification",zh:"后台编排与验证"},
    text: {en:"Job templates dispatch work to isolated workers, then collect artifacts for CI and independent review.",zh:"任务模板把工作派发到隔离环境，再收集产物供 CI 和独立审查。"},
  },
  {
    layer: 4, name: {en:"Agent-to-agent and tool integrations",zh:"Agent 与 Agent、工具的集成"},
    title: {en:"Registries lead portable identity",zh:"注册目录先于可移植身份落地"},
    text: {en:"Organizations can catalog agents today. IETF WIMSE is drafting portable workload identity for cross-organization use.",zh:"组织现在可以建立 Agent 目录。IETF WIMSE 正在制定供跨组织使用的可移植工作负载身份标准。"},
  },
  {
    layer: 5, name: {en:"Execution infrastructure",zh:"执行基础设施"},
    title: {en:"Sandboxed Fleet Runtimes",zh:"团队沙箱运行环境"},
    text: {en:"Scion, E2B, Modal and Kubernetes agent-sandbox provide isolated, reusable environments.",zh:"Scion、E2B、Modal 和 Kubernetes agent-sandbox 提供隔离、可复用的运行环境。"},
  },
];

export default function Landscape({lang, summary = false}) {
  return (
    <section className="refresh-section" aria-labelledby="landscape-title">
      <h2 id="landscape-title">{t({en:"December Landscape",zh:"12 月全景"}, lang)}</h2>
      <AutonomyMarker lang={lang}/>
      <div className="card-grid">
        {highlights.map(({layer, name, title, text}) => (
          <article className="refresh-card" key={layer} style={{"--accent": layer % 2 ? "var(--blue)" : "var(--cyan)"}}>
            <p className="card-meta">{t({en:`Layer ${layer}`,zh:`第 ${layer} 层`},lang)} · {t(name,lang)}</p>
            <h3>{t(title,lang)}</h3>
            <p>{t(text,lang)}</p>
          </article>
        ))}
      </div>
      {!summary && (
        <details className="march-baseline legacy-view">
          <summary>{t({en:"Explore the layers and protocols",zh:"展开各层与协议"},lang)}</summary>
          <LayerDetails lang={lang}/>
        </details>
      )}
    </section>
  );
}

function LayerDetails({lang}) {
  const w=useWidth();
  const mobile=w<640;
  const[exp,setExp]=useState(new Set());
  const toggle=k=>setExp(p=>{const n=new Set(p);n.has(k)?n.delete(k):n.add(k);return n;});

  const cardCols=mobile?1:2;
  const flowCols=mobile?1:3;
  const protoCols=mobile?2:3;

  return(
    <>
      {/* Layers */}
      <div style={{maxWidth:940,margin:"0 auto"}}>
        {layers.map((layer,li)=>(
          <div key={layer.id}>
            {li>0&&<Conn label={connLabels[li-1]} color={layer.color} lang={lang}/>}
            <div style={{background:`linear-gradient(160deg,${layer.glow},transparent 50%)`,border:`1px solid ${tint(layer.color,"18")}`,borderRadius:mobile?8:10,padding:mobile?"10px 8px 12px":"14px 14px 16px"}}>
              <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:mobile?8:12}}>
                <div style={{width:2,height:12,background:layer.color,borderRadius:1}}/>
                <span style={{fontFamily:mono,fontSize:mobile?10:12,fontWeight:700,color:layer.color}}>{t(layer.title,lang)}</span>
                <span style={{fontSize:mobile?8:10,color:C.textDim}}>{t(layer.sub,lang)}</span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:`repeat(${cardCols},1fr)`,gap:mobile?5:8}}>
                {layer.items.map(item=>{
                  const k=`${layer.id}-${t(item.name,lang)}`;
                  return <Card key={k} item={item} color={layer.color} glow={layer.glow} expanded={exp.has(k)} onToggle={()=>toggle(k)} mobile={mobile} lang={lang}/>;
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cross Flows */}
      <div style={{maxWidth:940,margin:mobile?"12px auto 0":"20px auto 0"}}>
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:mobile?8:10,padding:mobile?"10px 12px":"14px 16px"}}>
          <div style={{fontFamily:mono,fontSize:mobile?9:11,fontWeight:700,color:C.textSub,marginBottom:mobile?7:10}}>{t(i18n.flowTitle,lang)}</div>
          <div style={{display:"grid",gridTemplateColumns:`repeat(${flowCols},1fr)`,gap:mobile?8:14}}>
            {crossFlows.map(f=>(
              <div key={t(f.label,lang)} style={{borderLeft:`2px solid ${f.color}`,paddingLeft:9}}>
                <div style={{fontFamily:mono,fontSize:mobile?8.5:10,fontWeight:600,color:f.color,marginBottom:2}}>{t(f.label,lang)}</div>
                <div style={{color:C.textDim,fontSize:mobile?8.5:9.5,lineHeight:1.5}}>{t(f.path,lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Protocol Ref */}
      <div style={{maxWidth:940,margin:mobile?"8px auto 0":"12px auto 0"}}>
        <div style={{background:C.surfaceAlt,border:`1px solid ${C.border}`,borderRadius:mobile?8:10,padding:mobile?"10px 12px":"14px 16px"}}>
          <div style={{fontFamily:mono,fontSize:mobile?9:11,fontWeight:700,color:C.textSub,marginBottom:mobile?7:10}}>{t(i18n.protoTitle,lang)}</div>
          <div style={{display:"grid",gridTemplateColumns:`repeat(${protoCols},1fr)`,gap:mobile?"4px 8px":"6px 16px"}}>
            {protocols.map(p=>(
              <div key={p.p} style={{display:"flex",alignItems:"baseline",gap:4,padding:"2px 0"}}>
                <span style={{fontFamily:mono,fontSize:mobile?8.5:10,fontWeight:700,color:C.blue,minWidth:mobile?28:36}}>{p.p}</span>
                <span style={{fontSize:mobile?7.5:9.5,color:C.textDim}}>{p.by}</span>
                <span style={{fontSize:mobile?7.5:9.5,color:C.textSub,marginLeft:"auto",whiteSpace:"nowrap"}}>{t(p.r,lang)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
