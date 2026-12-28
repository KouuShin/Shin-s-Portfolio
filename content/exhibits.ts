import { projects, type PortfolioProject } from './portfolio';
import workflow from '../assets/dify-workflow.png';
import reader from '../assets/plugin-source-reader.png';
import tiler from '../assets/plugin-image-tiler.png';
import step from '../assets/plugin-step.png';
import business from '../assets/manufacturing-business-process.png';
import skill from '../assets/business-analysis-skill.png';
import agent from '../assets/manufacturing-agent-platform.png';
import agentVideo from '../assets/工程设计师智能体_5.mp4';

export type Exhibit = { id:string; title:string; category:string; tag:string; description:string; image?:string; video?:string; notes:string[]; project?:PortfolioProject };
export const exhibits:Exhibit[] = [
 {id:'agent',title:'工程设计师智能体_5',category:'Agents',tag:'PRODUCT DESIGN · IN PROGRESS',description:'A shared workspace for engineering tasks, evidence review and design decisions.',image:agent,video:agentVideo,notes:['Designed for manufacturing design engineers, with project conversations, source material and task results in one place.','The prototype brings together drawing information, part matching, hidden components, DQR review and deliverables.','Engineers prepare drafts; reviewers confirm the design before CAD execution.','A product prototype in development. CAD and enterprise integrations are not presented as production-ready.']},
 {id:'business',title:'From input to engineering delivery',category:'Workflows',tag:'BUSINESS PROCESS DESIGN',description:'A layered map of the work behind an engineering deliverable.',image:business,notes:['Validate customer inputs → define the engineering proposal → confirm the design → create 3D models → produce 2D drawings → release the engineering package.','L0–L3 decomposition connects outcomes, tasks and actions with roles, inputs, outputs, rules and tools.','DQR confirmation comes before modeling. Unresolved critical issues block the next stage.']},
 {id:'reader',title:'Engineering Source Reader',category:'Plugins',tag:'DIFY PLUGIN · V0.1.0',description:'Different engineering sources. One readable starting point.',image:reader,notes:['Normalizes local PDF, DOCX and image inputs.','Provides conservative STEP entity evidence without inferring CAD center points.','Developed as a local Dify plugin.']},
 {id:'tiler',title:'Image Tiler',category:'Plugins',tag:'DIFY PLUGIN · V0.0.4',description:'Smaller images, with the bigger picture kept intact.',image:tiler,notes:['Splits JPEG and PNG images into overlapping JPEG tiles.','Returns a traceable manifest connecting each tile to its source.','Developed as a local Dify plugin.']},
 {id:'step',title:'STEP Text Converter',category:'Plugins',tag:'DIFY PLUGIN · V0.2.1',description:'A simple bridge from STEP files to model-readable text.',image:step,notes:['Reads .stp / .step bytes and converts them into plain text for an LLM.','Performs conversion, not engineering analysis.','Developed as a local Dify plugin.']},
 {id:'flow',title:'Engineering document workflow',category:'Workflows',tag:'DIFY WORKFLOW',description:'Connecting file routing, image processing and structured results.',image:workflow,notes:['Routes PDF, image and STEP inputs to their respective processing paths.','Connects image tiling, drawing recognition, STEP text processing and result assembly.','The image shows the actual Dify workflow.']},
 {id:'skills',title:'Business Requirements Analysis',category:'Skills',tag:'PERSONAL SKILL · 01',description:'Understand the business first. Then decide how to build.',image:skill,notes:['Business Process Decomposition Skill.','Turns unstructured or inconsistent business descriptions into a clear, layered, actionable and reusable business architecture.','Maps business levels, data flows and dependencies before choosing agents, workflows or tools.']},
 {id:'skill-agent',title:'Requirements to Agent Architecture',category:'Skills',tag:'PERSONAL SKILL · 02',description:'Translating business requirements into an agent architecture.',notes:['A reusable skill connecting requirements analysis and agent architecture design.','Original screenshot to be added. The gradient cover is an abstract placeholder.']},
 ...projects.filter(p=>p.id!=='industrial-ai').map(p=>{const project=p.id==='ai-check'?{...p,title:'AI Mingjian'}:p;return {id:p.id,title:project.title,category:'Products',tag:p.label,description:p.description,image:p.image,notes:p.contribution,project};}),
];
export const filters=['All','Products','Agents','Workflows','Plugins','Skills'];

export const engineeringChapters = [
  { id: 'business', title: '先梳理工程交付流程', text: '从资料检查到出图交付，先明确角色、输入和交付物。建模前设置 DQR 确认。' },
  { id: 'skills', title: '把业务要求拆成可执行步骤', text: '把业务描述拆为流程、输入、输出和判断规则，再确定哪些环节适合交给 Dify。' },
  { id: 'reader', title: 'Engineering Source Reader · 统一资料入口', text: 'PDF、DOCX 和图片的读取方式不同。用插件读取这些资料，为下游处理提供统一入口。' },
  { id: 'tiler', title: 'Image Tiler · 放大局部并保留位置', text: '大图缩小后容易看不清局部。切成有重叠的小图，并用清单记录切片与原图的对应关系。' },
  { id: 'step', title: 'STEP Text Converter · 让流程读取 STEP 内容', text: '将 STEP 文件内容转成下游可读取的文本。工程含义仍需后续处理与人工判断。' },
].map(chapter => ({ ...chapter, image: exhibits.find(item => item.id === chapter.id)?.image }));

export const publishedExhibits = exhibits.filter(item =>
  item.id !== 'agent' && !engineeringChapters.some(chapter => chapter.id === item.id)
);
