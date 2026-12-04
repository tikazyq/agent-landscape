import { useState } from "react";
import { C, t } from "../shared";

const i18n = {
  filterByLevel:{en:"Filter by automation level",zh:"按自动化级别筛选"},
  all:{en:"All",zh:"全部"},

};

const protocolColors = {
  MCP:C.green, ACP:C.blue, "ACP via adapter":C.blue, "A2A":C.cyan, "A2UI":C.amber, "AG-UI":C.purple, "AP2":C.rose,
};

const types = {
  "CLI Agent": {label:{en:"CLI Agents",zh:"命令行 Agent"}, color:C.amber},
  IDE: {label:{en:"Editors",zh:"编辑器"}, color:C.blue},
  Mobile: {label:{en:"Mobile Controls",zh:"移动端控制"}, color:C.cyan},
  Framework: {label:{en:"Frameworks",zh:"框架"}, color:C.purple},
  Platform: {label:{en:"Platforms",zh:"平台"}, color:C.rose},
  Workbench: {label:{en:"Workbenches",zh:"工作台"}, color:C.blue},
  Sandbox: {label:{en:"Sandboxes",zh:"沙箱"}, color:C.green},
};

const tools = [
  {name:"Claude Code",by:"Anthropic",type:"CLI Agent",
    desc:{en:"Terminal-based AI coding agent with 1M token context",zh:"基于终端的 AI 编码 agent，100万 token 上下文"},
    protocols:["MCP","ACP via adapter"],levels:[2,3,4,5]},
  {name:"Gemini CLI",by:"Google",type:"CLI Agent",
    desc:{en:"Google's terminal agent with Plan Mode and Conductor",zh:"Google 终端 agent，支持 Plan Mode 和 Conductor"},
    protocols:["MCP","ACP"],levels:[2,3,4]},
  {name:"Codex CLI",by:"OpenAI",type:"CLI Agent",
    desc:{en:"OpenAI's terminal coding agent",zh:"OpenAI 终端编码 agent"},
    protocols:["MCP","ACP via adapter"],levels:[2,3,4]},
  {name:"OpenCode",by:"Open Source",type:"CLI Agent",
    desc:{en:"Open-source ACP-compatible terminal agent",zh:"开源 ACP 兼容终端 agent"},
    protocols:["MCP","ACP"],levels:[2,3]},
  {name:"Cursor → Grok Build",by:"SpaceX",type:"Workbench",
    desc:{en:"Cursor's successor coordinates coding agents on desktop and in the terminal.",zh:"Cursor 的后继产品，在桌面和终端中协调编程 Agent。"},
    protocols:[],levels:[2,3,4]},
  {name:"Windsurf → Devin Desktop",by:"Cognition",type:"Workbench",
    desc:{en:"Windsurf evolved into a workbench with local sessions and cloud agents.",zh:"Windsurf 演变为结合本地会话和云端 Agent 的工作台。"},
    protocols:["ACP"],levels:[2,3,4]},
  {name:"T3 Code",by:"Open Source",type:"Workbench",
    desc:{en:"Manage parallel agent sessions with native harness integrations and ACP providers.",zh:"通过原生 Agent 框架集成和 ACP 提供方管理并行会话。"},
    protocols:["ACP"],levels:[2,3,4]},
  {name:"Superset",by:"Open Source",type:"Workbench",
    desc:{en:"Run multiple coding agents with isolated Git worktrees.",zh:"通过隔离的 Git 工作树并行运行多个编程 Agent。"},
    protocols:[],levels:[2,3,4]},
  {name:"JetBrains AI",by:"JetBrains",type:"IDE",
    desc:{en:"AI integration with ACP Agent Registry for all JetBrains IDEs",zh:"通过 ACP Agent Registry 为所有 JetBrains IDE 提供 AI 集成"},
    protocols:["MCP","ACP"],levels:[2,3]},
  {name:"Zed",by:"Zed Industries",type:"IDE",
    desc:{en:"High-performance editor with native ACP support",zh:"高性能编辑器，原生 ACP 支持"},
    protocols:["MCP","ACP"],levels:[2,3]},
  {name:"GitHub Copilot",by:"GitHub/MS",type:"IDE",
    desc:{en:"Inline AI suggestions + Copilot CLI with ACP",zh:"内联 AI 建议 + Copilot CLI 支持 ACP"},
    protocols:["MCP","ACP"],levels:[1,2,3]},
  {name:"Claude Code RC",by:"Anthropic",type:"Mobile",
    desc:{en:"Remote Control — continue terminal sessions from phone",zh:"Remote Control — 从手机继续终端会话"},
    protocols:[],levels:[3,4]},
  {name:"CopilotKit",by:"CopilotKit",type:"Framework",
    desc:{en:"AG-UI protocol creator — full-stack agentic app framework",zh:"AG-UI 协议创建者 — 全栈 agentic 应用框架"},
    protocols:["AG-UI","A2UI","MCP"],levels:[2,3,4,5]},
  {name:"Google ADK",by:"Google",type:"Framework",
    desc:{en:"Agent Development Kit with A2A + A2UI integration",zh:"Agent 开发套件，集成 A2A + A2UI"},
    protocols:["A2A","A2UI","MCP"],levels:[3,4,5]},
  {name:"LangGraph",by:"LangChain",type:"Framework",
    desc:{en:"Stateful agent orchestration with AG-UI support",zh:"有状态 agent 编排，支持 AG-UI"},
    protocols:["AG-UI","MCP"],levels:[3,4,5]},
  {name:"BeeAI",by:"IBM/LF",type:"Platform",
    desc:{en:"Open-source agent orchestration platform (ACP→A2A migration)",zh:"开源 agent 编排平台 (ACP→A2A 迁移中)"},
    protocols:["A2A","MCP"],levels:[4,5]},
  {name:"Scion",by:"Google Cloud",type:"Sandbox",
    desc:{en:"Coordinates reusable execution environments through a hub and runtime brokers.",zh:"通过控制中心和运行时代理协调可复用的执行环境。"},
    protocols:[],levels:[3,4,5]},
  {name:"E2B",by:"E2B",type:"Sandbox",
    desc:{en:"Runs agent jobs in isolated Firecracker microVMs.",zh:"在隔离的 Firecracker 微虚拟机中运行 Agent 任务。"},
    protocols:[],levels:[3,4,5]},
];

export const toolCounts = { tools: tools.length, layers: Object.keys(types).length };

function protocolLabel(protocol, lang) {
  return protocol === "ACP via adapter" && lang === "zh" ? "ACP（通过适配器）" : protocol;
}

export default function ToolEcosystem({lang}) {
  const [level, setLevel] = useState(null);
  const filtered = tools.filter(tool => level === null || tool.levels.includes(level));

  return (
    <>
      <p className="section-note">{t({
        en: `${toolCounts.tools} tools across ${toolCounts.layers} tool layers`,
        zh: `${toolCounts.tools} 款工具，${toolCounts.layers} 个工具层级`,
      },lang)}</p>
      <div className="pill-row score-filters" role="group" aria-label={t(i18n.filterByLevel,lang)}>
        {[null, 1, 2, 3, 4, 5].map(value => (
          <button className="pill" type="button" key={value ?? "all"} aria-pressed={level === value} onClick={() => setLevel(value)}>
            {value === null ? t(i18n.all,lang) : `L${value}`}
          </button>
        ))}
      </div>
      {Object.entries(types).map(([type, {label, color}]) => {
        const group = filtered.filter(tool => tool.type === type);
        if (group.length === 0) return null;

        return (
          <section className="tool-group" key={type}>
            <h3>{t(label,lang)}</h3>
            <div className="card-grid">
              {group.map(tool => (
                <article className="refresh-card" key={tool.name} style={{"--accent": color}}>
                  <p className="card-meta">{tool.by}</p>
                  <h4>{tool.name}</h4>
                  <p>{t(tool.desc,lang)}</p>
                  <div className="pill-row evidence">
                    {tool.protocols.map(protocol => (
                      <span className="pill" key={protocol} style={{color: protocolColors[protocol]}}>
                        {protocolLabel(protocol,lang)}
                      </span>
                    ))}
                    {tool.levels.map(value => <span className="pill" key={value}>L{value}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
