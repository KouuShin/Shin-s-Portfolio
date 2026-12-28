import { motion, useReducedMotion } from 'framer-motion';
import { engineeringChapters, type Exhibit } from '../content/exhibits';
import { recruiterCases } from '../content/recruiterCases';

const stories: Record<string, [string, string]> = {
  'ai-check': ['怎样让销售学员练习不同难度的客户对话？', '这个原型是业务人员的配置端。每个模拟客户对应一种情境、沟通难度和启用状态。'],
  flow: ['图纸、文档和三维文件，怎样汇成一份可复核的结果？', '沿着节点之间的连线看：文件先按类型分流，分别识别或转换，最后汇总。'],
  agent: ['工程师能否在同一个工作区查看资料和待复核的结果？', '演示把任务对话与工程结果放在一起。需要工程判断的内容留给审阅者确认。'],
  business: ['从接收资料到交付图纸，中间有哪些交接？', '流程图按从资料检查到交付的顺序展开，DQR 确认安排在建模之前。'],
  reader: ['不同格式的工程资料，怎样进入同一个处理流程？', '插件负责读取 PDF、DOCX 和图片。STEP 文件只提供可读取的实体证据。'],
  tiler: ['把大图切成小块后，怎样找回每一块在原图里的位置？', '切片边缘保留重叠区域，清单记录它们与原图的对应关系，便于回查。'],
  step: ['怎样让文本处理流程读取 STEP 文件？', '插件将 STEP 文件内容转换为文本，输出保留给后续流程处理。'],
  skills: ['业务描述散在不同文档里，怎样整理成可以执行的步骤？', '先梳理角色、流程、输入和产出，再判断哪些环节适合工具协助。'],
  'skill-agent': ['怎样从业务需求推导出智能体的职责？', '这张图是结构示意。它表达输入、智能体处理和人工复核之间的关系。'],
  synapse: ['产品知识散在各处，怎样让团队在一个工作区使用它？', '原型把项目和知识管理放到同一个工作区，支持从已有资料开始工作。'],
  'bike-rental': ['租车的人怎样找到附近合适的自行车？', '演示从车辆筛选和可租状态开始，展示原型里的找车过程。'],
  'sleep-companion': ['睡前怎样用几步操作生成一段适合自己的声音？', '在原型里，用户输入喜欢的内容，选择时长，再开始生成。'],
};

export function ProjectStory({ item, cover, title }: { item: Exhibit; cover: string; title: string }) {
  const reduced = useReducedMotion();
  const [question, caption] = stories[item.id];
  const context = recruiterCases[item.id];
  const video = item.video ?? item.project?.video;
  const images = [...new Set([item.image, ...(item.project?.images ?? [])].filter(Boolean))] as string[];
  const primary = item.id === 'ai-check' ? images[1] : images[0];
  return <div className="project-story">
    <div className="story-spread">
    <header className="story-lead">
      <p className="story-label">{item.tag}</p>
      <h2 id="project-title">{title}</h2>
      <p className="story-question">{question}</p>
      <dl className="story-facts">
        {item.project?.date && <div><dt>时间</dt><dd>{item.project.date}</dd></div>}
        {item.project?.role && <div><dt>角色</dt><dd>{item.project.role}</dd></div>}
        <div><dt>可查看的材料</dt><dd>{video ? '项目演示' : primary ? '项目截图' : '架构示意'}</dd></div>
        {context && <div><dt>当前进展</dt><dd>{context.status}</dd></div>}
      </dl>
    </header>
    <motion.figure initial={reduced ? false : { opacity: .72, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      {video
        ? <video src={video} controls playsInline preload="metadata" aria-label={item.title} />
        : <img src={primary ?? cover} alt={item.title} />}
      <figcaption>{caption}</figcaption>
    </motion.figure>
    </div>
    {context && <section className="story-copy">
      <h3>我的参与和判断</h3>
      <p>{context.role}</p><p>{context.decision}</p>
    </section>}
    {item.id === 'flow' && engineeringChapters.map(chapter => <section className="story-spread" key={chapter.id}>
      <div><h3>{chapter.title}</h3><p>{chapter.text}</p></div>
      {chapter.image && <figure><img src={chapter.image} alt={chapter.title} loading="lazy" /></figure>}
    </section>)}
    {item.project?.detailSections?.map(section => <section className="story-copy" key={section.title}>
      <h3>{section.title}</h3>
      {section.body && <p>{section.body}</p>}
      {section.items && <ul>{section.items.map(note => <li key={note}>{note}</li>)}</ul>}
    </section>)}
    {images.filter(src => src !== primary && src !== item.image).map(src => <figure key={src}><img src={src} alt={item.title + ' 相关界面'} loading="lazy" /></figure>)}
  </div>;
}
