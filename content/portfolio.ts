import profileImage from '@/assets/profile-image.png';
import personalPhoto from '@/assets/personalphoto.png';
import vibecoderImage from '@/assets/VIBECODER.png';
import diplomaImage from '@/assets/diploma.jpg';
import aiArt1 from '@/assets/AiArt_1.png';
import aiArt2 from '@/assets/AiArt_2.png';
import aiArt3 from '@/assets/AiArt_3.png';
import aiArt4 from '@/assets/AiArt_4.png';
import aiArt5 from '@/assets/AiArt_5.png';
import synapseCover from '@/assets/synapse-ai-assistant_cover_page.png';
import synapseAssistant from '@/assets/synapse-ai-assistant.png';
import synapseCoverPage from '@/assets/synapse-ai-coverpage.jpg';
import synapseDashboard from '@/assets/synapse-dashboard.png';
import synapseLogin from '@/assets/synapse-login.png';
import synapseWorkflow from '@/assets/synapse-workflow.png';
import bikeRentalVideo from '@/assets/bikerental_demo.mp4';
import bikeRentalCover from '@/assets/ai_dealer_cover_page.png';
import aiMingjianCover from '@/assets/ai-mingjian_cover_page.png';
import aiMingjianStudy from '@/assets/ai-mingjian-study.png';
import aiMingjianWorkspace from '@/assets/ai-mingjian-workspace.png';
import sleepCover from '@/assets/ai_beautiful_cover.png';
import sleepVideo from '@/assets/助眠demo.mp4';

export const siteConfig = {
  name: 'Xinyi Kou',
  linkedin: 'https://www.linkedin.com/in/xinyi-kou-12a732334/',
} as const;

export const manifesto = {
  name: siteConfig.name,
  index: '001',
  title: 'I do not define myself by any title.',
  titleCn:
    'I do not define myself by any title. I define myself by curiosity, and by the progress I keep making.',
  subtitle:
    'I do not define myself by any title. I define myself by curiosity, and by the progress I keep making.',
  bio:
    'I turn business processes into testable AI workflows, skills, and product prototypes — then use what I build to understand where the technology truly helps.',
  portrait: profileImage,
  personalPhoto,
  vibecoderImage,
};

export const capabilityPlates = [
  {
    code: 'A01',
    title: 'Problem Framing',
    body: 'Find the operational problem behind a request, define its boundaries, and turn it into a product direction that can be tested.',
  },
  {
    code: 'A02',
    title: 'Workflow Translation',
    body: 'Translate business processes into roles, rules, review gates, structured inputs and reusable AI workflows.',
  },
  {
    code: 'A03',
    title: 'AI Prototyping',
    body: 'Build with multimodal models, Dify, skills, scripts, RAG, and agent frameworks to test what AI can and cannot reliably do.',
  },
  {
    code: 'A04',
    title: 'Product Delivery',
    body: 'Connect PRDs, user journeys, high-fidelity prototypes, platform integration, and human review into an executable product loop.',
  },
];

export const exhibitionNodes = [
  {
    id: 'ai-check',
    label: 'Case File 01',
    title: 'AI 明检',
    color: '#2457ff',
    position: 'rightTop',
    summary:
      'AI simulated customer training and assessment for automotive sales inspection scenarios.',
  },
  {
    id: 'industrial-ai',
    label: 'Work in Progress',
    title: 'Industrial AI Workflow',
    color: '#6d7563',
    position: 'leftBottom',
    summary:
      'Turning engineering documents, conditions, comparison logic, and review rules into reusable AI workflows and skills.',
  },
  {
    id: 'synapse',
    label: 'AI Product Lab',
    title: 'Synapse',
    color: '#d72418',
    position: 'rightBottom',
    summary:
      'Exploring how product documents, development evidence, and actual code logic can stay connected as a system changes.',
  },
  {
    id: 'memory-layer',
    label: 'Memory Sample',
    title: 'Origin',
    color: '#f0c62d',
    position: 'leftTop',
    summary:
      'University of Melbourne UX training, Midjourney China Lab, visual trend tracking, boxing, hackathons, and curiosity notes.',
  },
];

export const timelineEntries = [
  {
    year: '2022',
    meta: 'Melbourne',
    title: 'University of Melbourne',
    body:
      'Studied user experience design, HCI, usability evaluation, user research, interface design, and database systems.',
  },
  {
    year: '2024',
    meta: 'AI Image Product',
    title: 'Midjourney China Lab',
    body:
      'Worked on AI image product operations and growth, Xiaohongshu content planning, AIGC examples, and visual trend tracking.',
    image: vibecoderImage,
    gallery: [aiArt1, aiArt2, aiArt3, aiArt4, aiArt5],
  },
  {
    year: '2025',
    meta: 'Graduation',
    title: 'Bachelor Degree',
    body:
      'Graduated from UX design and shifted attention toward AI products, business systems, and product delivery in real organizations.',
    image: diplomaImage,
  },
  {
    year: '2025+',
    meta: 'Automotive B-side',
    title: 'Business Analyst / Product Assistant',
    body:
      'Joined Shanghai Bizite, supporting Volvo DMS, LTO, parts, CRM, business requirement analysis, issue diagnosis, product solutions, and cross-team alignment.',
  },
  {
    year: 'Now',
    meta: 'Industrial AI / Product Lab',
    title: 'From AI Workflows to Agents',
    body:
      'Designing AI workflows for manufacturing engineering tasks while using Synapse as a personal lab for knowledge continuity, change awareness, skills, and evidence-based agents.',
  },
];

export type ProjectKind = 'gallery' | 'video' | 'plate';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  label: string;
  date: string;
  role: string;
  type: string;
  description: string;
  contribution: string[];
  cardHighlights?: string[];
  problem?: string;
  outcome?: string;
  skills?: string[];
  detailSections?: Array<{
    title: string;
    body?: string;
    items?: string[];
  }>;
  image?: string;
  images?: string[];
  video?: string;
  accent: string;
  kind: ProjectKind;
}

export const projects: PortfolioProject[] = [
  {
    id: 'ai-check',
    index: '017',
    title: 'AI 明检',
    label: 'Main Case / AI Assessment',
    date: '2026.05 - Now',
    role: '业务背景、目标说明与原型试用',
    type: '汽车销售语音考核方案',
    description: '业务人员配置考核任务，学员与模拟客户进行语音对话，店长查看完成情况和报告。',
    contribution: [
      '我向 AI 说明销售考核的背景和预期体验，由 AI 协助实现方案和原型，再由我试用并检查结果。',
    ],
    problem: '同一次考核涉及业务人员、销售学员和店长。每个人在什么时候操作、需要看见什么信息？',
    outcome: '现有方案覆盖 PC 端任务配置和学员端语音考核，包含评分规则、权限与报告交互。',
    detailSections: [
      { title: '任务怎样流转', items: [
        '业务人员设定模拟客户、考核范围和评分维度，再向门店下发任务。',
        '学员从任务日历进入考核，确认要求，开始与模拟客户对话。',
        '对话结束后进入评分中状态，生成报告后可以查看分项结果和建议。',
        '店长查看团队的完成情况，跟进后续训练。',
      ] },
      { title: '加载超时，考试资格怎么办？', body: '学员已经进入考核，系统却迟迟没有加载完成。需求中约定，加载超过 5 秒时提示网络异常，暂停计时，并保留这次考试资格。等待系统的时间不应计入学员的作答时间。' },
      { title: '怎样验收这条规则', body: '让加载请求超过 5 秒，观察学员是否看到暂停提示，核对剩余时间和可用考试次数是否保持一致。这是按需求列出的验收方法，实际运行结果待核实。' },
      { title: '我的进一步设想：中断后，学员最想知道什么？', body: '我担心学员断网后最着急的是“刚才的回答还在吗”。我希望自动保存进度，只在确认保存成功后告诉学员保存到了哪里、从哪一步继续。错过考试是另一种情况：如果允许补考，就提供申请入口；需要人工处理时，显示负责人的联系方式。' },
      { title: '我会怎样试用', body: '我会沿学员的操作顺序走一遍：答题时断网，再重新进入，核对提示与实际恢复的答案；再用一项已过期的任务，检查能否找到补考申请或联系人。这是验证计划，续考和补考仍是设计设想。' },
    ],
    image: aiMingjianStudy,
    images: [aiMingjianWorkspace, aiMingjianCover],
    accent: '#2457ff',
    kind: 'gallery',
  },
  {
    id: 'industrial-ai',
    index: '021',
    title: 'Industrial AI Workflow',
    label: 'Main Case / Work in Progress',
    date: '2026 - Now',
    role: 'AI Workflow Planning / Design / Integration',
    type: 'Manufacturing engineering automation',
    description:
      'Designing a reusable AI workflow for manufacturing engineering tasks: recognizing PDF and PNG inputs, extracting engineering conditions, mapping and comparing information, and returning structured results for downstream DQR and CAA processes.',
    contribution: [
      'Plan and build the AI workflow, define its boundaries, and connect it with the surrounding platform.',
      'Translate engineering SOPs into skills composed of judgment rules, steps, tools, scripts, references, and templates.',
      'Combine semantic classification, multimodal extraction, format conversion, low-confidence suggestions, and explicit human confirmation.',
    ],
    cardHighlights: [
      'Goal: move engineers away from repetitive checking, searching, comparing, and clicking toward defining the rules that guide AI.',
      'Role: own AI workflow planning, design, prototyping, and third-party platform integration.',
      'Status: workflow under active development; architecture and output contracts defined, business validation ongoing.',
    ],
    problem:
      'Engineering work contains repeated document checks, information lookup, comparison, and manual judgment. These steps are time-consuming, easy to miss, and difficult for the organization to retain as reusable knowledge.',
    outcome:
      'An in-progress workflow architecture that converts PDF and PNG inputs into reviewable structured data for DQR and CAA processes, while preserving human confirmation for extracted facts, comparisons, and final judgments.',
    skills: [
      'AI workflow architecture',
      'Multimodal document understanding',
      'Skill design',
      'Human-in-the-loop design',
      'Platform integration',
    ],
    detailSections: [
      {
        title: 'Product Goal',
        body:
          'The aim is not to remove engineering judgment. It is to let engineers become rule makers: they capture their process and experience, direct AI through reusable skills, and retain those assets inside the organization.',
      },
      {
        title: 'Workflow Framework',
        items: [
          'Input: engineering PDFs and PNGs from existing business processes.',
          'Processing: document recognition, engineering-condition extraction, semantic classification, mapping, comparison, and format conversion.',
          'Review: low-confidence suggestions and all important extracted, compared, or judged results remain subject to human confirmation.',
          'Output: two structured JSON packages carrying the information needed by downstream DQR and CAA processes.',
        ],
      },
      {
        title: 'Knowledge as an Operational Asset',
        body:
          'Skills translate business experience from macro to micro: SOP, judgment rules, steps, tools, scripts, references, and templates. This makes the workflow repeatable and lets the company retain more than a one-off automation result.',
      },
      {
        title: 'Current Status',
        body:
          'The workflow is being built and tested. The portfolio presents the product architecture, design decisions, and role boundaries rather than claiming completed production impact or unverified efficiency metrics.',
      },
    ],
    accent: '#6d7563',
    kind: 'plate',
  },
  {
    id: 'synapse',
    index: '026',
    title: 'Synapse',
    label: 'AI Product Lab / Demo',
    date: '2025 - Now',
    role: 'Problem Definition / Product Architecture / Prototype',
    type: 'Knowledge continuity and product-development agent',
    description:
      'A continuing AI product experiment born from a real collaboration gap: product documents, development work, and actual code logic evolve together, but teams often cannot perceive how one change affects the others.',
    contribution: [
      'Defined a knowledge structure that separates raw sources, current effective documents, retrieval indexes, code evidence, task context, rules, skills, and outputs.',
      'Designed change-aware loops for document updates and PRD writing, including evidence retrieval, impact analysis, code cross-checking, and human calibration.',
      'Prototyped the product direction from a Knowledge Engine into a Digital Employee that can use organizational knowledge to perform bounded work.',
    ],
    cardHighlights: [
      'Problem: product documents, development decisions, and code logic become disconnected as each side changes.',
      'Evolution: Knowledge Engine → change awareness → evidence-based Digital Employee.',
      'Status: personal AI Product Lab and prototype, used to test product hypotheses and agent boundaries.',
    ],
    problem:
      'Documents are scattered, handovers are difficult, and important context remains with individuals. When a product rule or implementation changes, the connected documents and code are not automatically understood as one evolving system.',
    outcome:
      'A prototype architecture for preserving current business knowledge and letting an agent retrieve evidence, identify conflicts, analyze impact, draft product documents, and route uncertain decisions back to people.',
    skills: [
      'Product discovery',
      'Knowledge architecture',
      'RAG and evidence design',
      'Agent workflow design',
      'Human calibration',
    ],
    detailSections: [
      {
        title: 'Why Synapse Exists',
        body:
          'The idea began with repeated product work: historical documents were fragmented, handovers lost context, and product intent could diverge from development decisions and actual code. A change in one place often affected another, but the relationship was invisible.',
      },
      {
        title: 'Stage 01 — Knowledge Engine',
        body:
          'The first stage focused on continuity: preserve raw sources, organize current effective documents, retain evidence and code knowledge, and make business rules traceable instead of relying on individual memory.',
      },
      {
        title: 'Stage 02 — Change Awareness',
        body:
          'The next question was not only where knowledge lives, but how it changes. Synapse explores relationships between product documents, development evidence, and code logic so that conflicts and downstream impact can be surfaced for review.',
      },
      {
        title: 'Stage 03 — Digital Employee',
        body:
          'Once knowledge has structure and provenance, an agent can perform bounded tasks: clarify requirements, retrieve evidence, compare document intent with code reality, analyze impact, draft a PRD, and ask people to resolve uncertainty.',
      },
      {
        title: 'Product Boundary',
        items: [
          'RAG finds evidence; it does not make the final business decision.',
          'Agents plan, compare, and draft within explicit workflows and shared state.',
          'Code is implementation evidence, not automatically the correct business definition.',
          'Conflicts, missing evidence, and consequential changes return to human review.',
        ],
      },
      {
        title: 'Prototype Status',
        body:
          'Synapse is a personal AI Product Lab rather than a deployed enterprise platform. It demonstrates how I discover a recurring organizational problem, define an architecture, build reusable skills and workflows, and test the boundaries of an agent-based solution.',
      },
    ],
    image: synapseCover,
    images: [synapseCoverPage, synapseLogin, synapseAssistant, synapseDashboard, synapseWorkflow],
    accent: '#d72418',
    kind: 'gallery',
  },
  {
    id: 'bike-rental',
    index: '041',
    title: 'C2C Bike Rental',
    label: 'UX/UI Design / Product MVP',
    date: '2025.09',
    role: 'Product & UX/UI Design',
    type: 'Two-sided marketplace MVP',
    description:
      'A zero-to-one C2C bike rental concept designed around the trust, payment, handoff, return, and dispute needs of both owners and renters.',
    contribution: [
      'Mapped separate owner and renter journeys across the complete transaction lifecycle.',
      'Defined the MVP boundary, shared capabilities, order state machine, deposit holding period, and dispute flow.',
      'Translated the product logic into a high-fidelity mobile prototype and WeChat mini-program experiment.',
    ],
    cardHighlights: [
      'Defined a two-sided transaction from vehicle publishing to payment, handoff, return, settlement, and appeal.',
      'Used user journeys to expose trust, vehicle-condition evidence, and fund-transparency requirements.',
      'Reduced the P0 scope to the smallest complete transaction loop.',
    ],
    problem:
      'Peer-to-peer bike rental requires more than a listing page: both sides need confidence in identity, vehicle condition, payment custody, handoff, return, and dispute handling.',
    outcome:
      'A scoped P0 product concept with two-sided user journeys, a complete order lifecycle, high-fidelity interface direction, and a mini-program prototype experiment.',
    skills: [
      'MVP definition',
      'Two-sided marketplace design',
      'User journey mapping',
      'State-machine design',
      'High-fidelity prototyping',
    ],
    detailSections: [
      {
        title: 'MVP Decision',
        body:
          'The P0 scope prioritizes one complete transaction loop: account and rule confirmation, vehicle discovery, owner approval, payment and deposit custody, handoff, return, settlement, and appeal. Recommendation algorithms, advanced credit scoring, and analytics remain outside the first version.',
      },
      {
        title: 'Two-Sided Journey',
        items: [
          'Renter: understand rules, find a bike, choose time and place, request rental, pay, collect, return, and track deposit release.',
          'Owner: publish a vehicle, review a request, verify secured funds, coordinate handoff, inspect the return, receive payment, or initiate an appeal.',
          'Shared trust layer: identity verification, platform messaging, vehicle-condition evidence, traceable funds, and visible order status.',
        ],
      },
    ],
    image: bikeRentalCover,
    video: bikeRentalVideo,
    accent: '#f0c62d',
    kind: 'video',
  },
  {
    id: 'sleep-companion',
    index: '046',
    title: 'AI Sleep Companion',
    label: 'Concept & Design',
    date: '2025.11',
    role: 'Concept & Design',
    type: 'Consumer AI app',
    description:
      'A concept platform using AI to offer personalized soundscapes and sleep recommendations.',
    contribution: [
      'Explored AI-assisted wellness interaction.',
      'Created visual and interaction prototype for a consumer-facing concept.',
    ],
    image: sleepCover,
    video: sleepVideo,
    accent: '#d72418',
    kind: 'video',
  },
];
