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
  {name:"CodeBuddy",by:"Tencent",type:"CLI Agent",
    desc:{
      en:"Tencent’s coding agent spans an IDE, editor plugins and a CLI. Ask answers questions, Craft edits code and IDE Plan waits for approval. The CLI supports subagents, agent teams, allow/ask/deny rules and an OS-level Bash sandbox.",
      zh:"腾讯的编程 Agent，提供 IDE、编辑器插件和命令行。Ask 模式答疑，Craft 模式改代码，IDE 的 Plan 模式先拟定方案，再等用户批准。命令行支持子 Agent、Agent 团队、允许／询问／拒绝规则和操作系统级 Bash 沙箱。",
    },
    protocols:["MCP"],levels:[1,2,3,4],
    sources:[
      [{en:"Product overview",zh:"产品概览"},"https://cloud.tencent.com/document/product/1831/134342"],
      [{en:"Craft mode",zh:"Craft 模式"},"https://cloud.tencent.com/document/product/1831/134360"],
      [{en:"IDE Plan mode",zh:"IDE Plan 模式"},"https://www.codebuddy.cn/docs/ide/Features/Plan-Mode"],
      [{en:"Headless CLI",zh:"命令行无人值守模式"},"https://www.codebuddy.cn/docs/cli/headless"],
      [{en:"Agent teams",zh:"Agent 团队"},"https://www.codebuddy.cn/docs/cli/agent-teams"],
      [{en:"CLI permissions",zh:"命令行权限"},"https://www.codebuddy.cn/docs/cli/permission-modes"],
      [{en:"Bash sandbox",zh:"Bash 沙箱"},"https://www.codebuddy.cn/docs/cli/bash-sandboxing"],
    ]},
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
  {name:"WorkBuddy",by:"Tencent",type:"Workbench",
    desc:{
      en:"Tencent’s office agent works from the desktop, WeChat and WeCom. A single expert handles a task directly, or a team lead splits work among experts. Desktop workspace permissions are sandboxed by default. The enterprise edition adds organization-level access controls and audit logs.",
      zh:"腾讯的办公 Agent，可从桌面端、微信和企业微信使用。任务可以交给单个专家，也可以由专家团队的负责人拆分后并行处理。桌面端默认在沙箱权限下访问工作区，企业版提供组织权限管理和审计日志。",
    },
    protocols:[],levels:[3,4],
    sources:[
      [{en:"Product overview",zh:"产品概览"},"https://cloud.tencent.com/document/product/1831/134384"],
      [{en:"Expert modes",zh:"专家模式"},"https://cloud.tencent.com/document/product/1831/134393"],
      [{en:"Desktop permissions",zh:"桌面端权限"},"https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Permission-Modes"],
      [{en:"Enterprise controls",zh:"企业管理"},"https://www.workbuddy.cn/enterprise/"],
    ]},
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
  {name:"Instinct",by:"Spear Street Technology",type:"Mobile",
    desc:{
      en:"A personal assistant you can text via SMS, iMessage or WhatsApp, or reach by phone. The founder describes Trusted Person as a network of approved contacts with relationship-specific permissions. Reported Stripe Link checkout uses per-merchant, per-amount approval with a one-use credential, while current terms assign email and booking oversight to the user.",
      zh:"可通过短信、iMessage、WhatsApp 或电话联系的个人助手。据创始人介绍，Trusted Person 只连接获准联系人并按关系授权。已报道的 Stripe Link 结账采用按商户和金额的逐笔授权与一次性凭证，现行条款则将邮件与预订的监督责任交由用户。",
    },
    protocols:[],levels:[3,4],
    sources:[
      [{en:"Launch announcement",zh:"发布公告"},"https://x.com/noahrshinn/status/2092691344456351744"],
      [{en:"Trusted Person",zh:"Trusted Person（可信联系人）"},"https://x.com/noahrshinn/status/2097794967574028448"],
      [{en:"Terms of service",zh:"服务条款"},"https://instinct.com/terms"],
      [{en:"Stripe Link documentation",zh:"Stripe Link 文档"},"https://docs.stripe.com/agentic-commerce/agents/link-agent-wallet/use-link-wallet-pay-online.md?locale=en-US"],
    ]},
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
                  {tool.sources && (
                    <div className="evidence">
                      {tool.sources.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{t(label,lang)}</a>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
