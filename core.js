/* Environment preflight: no filesystem, storage, network or DOM required. */
(function(root){
"use strict";
const tools=Object.freeze({powershell:"PowerShell",winget:"WinGet",git:"Git",node:"Node.js",npm:"npm",codex:"Codex CLI",claude:"Claude Code"});
const docs=Object.freeze({powershell:"https://learn.microsoft.com/powershell/scripting/install/installing-powershell-on-windows",winget:"https://learn.microsoft.com/windows/package-manager/winget/",git:"https://git-scm.com/downloads/win",node:"https://nodejs.org/en/download",npm:"https://nodejs.org/en/download",codex:"https://developers.openai.com/codex/cli/",claude:"https://code.claude.com/docs/en/setup"});
const keys=Object.keys(tools), states=["yes","no","unknown"], archs=["x64","arm64","x86","unknown"];
const blank=()=>({schema:"acd-preflight/1",os:"windows",arch:"unknown",tools:Object.fromEntries(keys.map(k=>[k,"unknown"]))});
function check(input){const x=input;if(!x||typeof x!=="object"||x.schema!=="acd-preflight/1"||x.os!=="windows"||!archs.includes(x.arch)||!x.tools||typeof x.tools!=="object"||Array.isArray(x.tools)||Object.keys(x.tools).length!==keys.length||keys.some(k=>!states.includes(x.tools[k]))||Object.keys(x).some(k=>!["schema","os","arch","tools"].includes(k)))throw new Error("报告格式不匹配。请使用本版预检脚本或本页导出的 JSON。");const v=blank();v.arch=x.arch;for(const k of keys)v.tools[k]=x.tools[k];return v;}
/* Project exactly the seven allowlisted fields from the original Tauri detect_system result. Never copy paths, versions or free text. */
function projectLegacy(x){if(!x||x.isWindows!==true)throw new Error("仅支持 Windows 的环境报告。");const v=blank();v.arch=({x86_64:"x64",aarch64:"arm64",i686:"x86",x86:"x86"})[x.arch]||"unknown";for(const k of keys){const b=x[k]?.installed;v.tools[k]=b===true?"yes":b===false?"no":"unknown";}return check(v);}
function plan(report,mode){const r=check(report);if(!["codex","claude","both"].includes(mode))throw new Error("不支持的目标");const t=r.tools, targets=mode==="both"?["codex","claude"]:[mode];const lines=[];const add=(label,description,link=null)=>lines.push({label,description,link});
if(r.arch==="arm64")add("核对系统架构","本机为 ARM64。先在对应产品的官方文档确认原生支持及安装包架构，不默认选 x64。");
if(r.arch==="x86")add("核对系统架构","本机标为 x86。请核对官方是否支持 32 位，不要直接使用 x64/ARM64 安装包。");
if(t.powershell!=="yes")add(t.powershell==="no"?"检查 PowerShell 入口":"确认终端入口","未确认 PowerShell 可用；可从 Windows 开始菜单查找 Windows PowerShell 或 PowerShell。",docs.powershell);
if(targets.includes("claude")&&t.git!=="yes")add("核对 Git / Git Bash","准备使用 Claude Code 的 Windows 本机路线时，先确认 Git for Windows / Git Bash。"+(t.winget==="yes"?"若使用 WinGet，可以先查包：winget show --id Git.Git --exact --source winget。此命令只显示信息。":"没有确认 WinGet 也不影响从 Git 官方下载页手动安装。"),docs.git);
for(const k of targets){const nm=tools[k];if(t[k]==="yes")add("核验已有 "+nm,"已发现同名入口，不等于已登录或可正常运行。确认来源可信后，在新终端手动运行 "+k+" --version。",docs[k]);else if(t[k]==="no")add("准备安装 "+nm,"当前搜索范围内未发现同名入口。先在开始菜单/已安装应用中复核，避免重复安装；确实未安装时按官方 Windows 说明选一种方式。安装后新开终端并运行 "+k+" --version。",docs[k]);else add("确认 "+nm+" 是否已有","没有可靠检测结果。手动检查是否存在该工具；确认来源后运行 "+k+" --version，依结果决定是否安装。",docs[k]);}
if((t.node==="yes")!==(t.npm==="yes")&&(t.node==="no"||t.npm==="no"))add("可选：排查 Node / npm 不一致","只有选用 npm 安装路线才需要处理这个差异。先开新终端复查，不要用不明镜像或降级脚本。",docs.node);
else if(t.node!=="yes"||t.npm!=="yes")add("可选：选择 npm 路线时","没有同时确认 Node.js 和 npm。仅当官方安装方式要求 npm 时，才从 Node.js 官网准备受支持版本；原生安装方式不因此被拦住。",docs.node);
add("完成后的自检","重新运行预检。登录或授权仅在工具自己的官方界面操作；不要把 API Key、配置目录或终端截图发进问题反馈。");return lines;}
const api={tools,keys,docs,blank,check,plan,projectLegacy};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ACD=api;
})(globalThis);