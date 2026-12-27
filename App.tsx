import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { exhibits, filters, type Exhibit } from './content/exhibits';
import { timelineEntries } from './content/portfolio';
import { recruiterCases } from './content/recruiterCases';
import { ProjectCaseViewer } from './components/ProjectCaseViewer';
import { ProjectFilmPreview } from './components/ProjectFilmPreview';
import { CardSwap } from './components/CardSwap';
import photo from './assets/sink-editorial-portrait.png';
import { Photography } from './components/Photography';
import './styles/studio.css';
import './styles/editorial.css';

type Page='Home'|'Work'|'Photography'|'About';
const caseOrder = ['ai-check', 'flow'];
const orderedWork = [
 ...caseOrder.flatMap(id => exhibits.filter(item => item.id === id)),
 ...exhibits.filter(item => !caseOrder.includes(item.id)),
];
export default function App(){
 const [page,setPage]=useState<Page>('Home');
 const [filter,setFilter]=useState('All');
 const [selected,setSelected]=useState('ai-check');

 const [showIndex,setShowIndex]=useState(false);
 const [detail,setDetail]=useState<Exhibit|null>(null);
 const contactDialog=useRef<HTMLDialogElement>(null);
 const [zoom,setZoom]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const lastFocus=useRef<HTMLElement|null>(null);
 const reduced=useReducedMotion();

 const filtered=orderedWork.filter(x=>filter==='All'||x.category===filter);
 const active=filtered.find(x=>x.id===selected)||filtered[0];
 const activeCase = recruiterCases[active.id];
 const detailCase = detail ? recruiterCases[detail.id] : undefined;
 const index=filtered.indexOf(active);
 const go=(next:Page)=>{setPage(next);window.scrollTo(0,0);};
 const open=(item:Exhibit)=>{lastFocus.current=document.activeElement as HTMLElement;setZoom(false);setDetail(item);};
 const closing=useRef(false);
 const close=async()=>{if(closing.current)return;closing.current=true;try{if(dialog.current&&!reduced)await dialog.current.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(12px) scale(.985)'}],{duration:150,easing:'ease-in'}).finished;}finally{setDetail(null);closing.current=false;}};
 const browse=(dir:number)=>{setSelected(filtered[(index+dir+filtered.length)%filtered.length].id);};
 useEffect(()=>{if(detail){dialog.current?.showModal();dialog.current?.scrollTo(0,0);if(!reduced)dialog.current?.animate([{opacity:0,transform:'translateY(20px) scale(.98)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'});const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;};}dialog.current?.close();lastFocus.current?.focus();},[detail]);
 const work=(id='ai-check')=>{setSelected(id);setFilter('All');setShowIndex(false);go('Work');};
 useEffect(()=>{const pending=[photo,...exhibits.map(x=>x.image).filter(Boolean)] as string[];pending.forEach(src=>{const img=new Image();img.src=src;});},[]);
 return <div className="journal">
  <header className="journal-header"><button className="journal-logo" onClick={()=>go('Home')} aria-label="Sink home">Sink<span className="logo-dot">.</span></button><nav aria-label="Main navigation">{(['Work','Photography','About'] as Page[]).map(p=><button key={p} aria-current={page===p?'page':undefined} onClick={()=>go(p)}>{p}</button>)}<button onClick={()=>contactDialog.current?.showModal()}>Contact <ArrowUpRight size={12}/></button></nav></header>
  <motion.main key={page} initial={{opacity:reduced?1:.55}} animate={{opacity:1}} transition={{duration:.22}}>
   {page==='Home'&&<section className="editorial-home" aria-label="Introduction">
    <div className="home-issue"><span>SELECTED WORK &</span><span>ONGOING EXPLORATIONS</span><span className="issue-number">2026 — ∞</span></div>
    <figure className="home-portrait"><span className="portrait-stack"><img src={photo} alt="Sink — blue print portrait with red hand-drawn details"/></span><figcaption>a little more me</figcaption></figure>
    <div className="editorial-intro"><h1><span className="intro-greeting">Hello, I’m</span><br/><span className="name-play" aria-label="Sink"><span className="letter">S</span><span className="letter">i</span><span className="letter">n</span><span className="letter">k</span><span className="name-dot">.</span></span></h1><p>我是寇欣怡。<br/>我参与汽车业务系统与制造业 AI 项目的需求梳理。</p><div className="home-actions"><button className="editorial-work-link" onClick={()=>work()}>我的项目<br/><em>从 AI 明检开始</em><ArrowUpRight size={23}/></button>
    <button className="home-specimen" onClick={()=>open(orderedWork[0])} aria-label="阅读 AI 明检案例"><img src={exhibits.find(x=>x.id==='ai-check')?.image} alt="Original AI Mingjian artwork"/><span>AI 明检 / 语音考核方案</span></button></div></div>
    <span className="home-margin-note">A little curiosity goes a long way.</span>
   </section>}
   {page==='Work'&&<section className="editorial-work" aria-label="Selected work">
    <div className="work-heading"><h1>Things<br/><em>in the making.</em></h1><div className="work-tools"><button onClick={()=>setShowIndex(!showIndex)} aria-expanded={showIndex}>{showIndex?'Close index −':'View index +'}</button><span>{exhibits.length} selected pieces</span></div></div>
    <div className="editorial-filters" aria-label="Filter work">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);}}>{f}<sup>{f==='All'?exhibits.length:exhibits.filter(x=>x.category===f).length}</sup></button>)}</div>
    {showIndex?<div className="editorial-index">{filtered.map((x,i)=><button key={x.id} onClick={()=>{setSelected(x.id);setShowIndex(false);}}><span>{String(i+1).padStart(2,'0')}</span><strong>{recruiterCases[x.id]?.title ?? x.title}</strong><small>{x.category}</small><ArrowUpRight size={16}/></button>)}</div>:<div className="gallery-scene gallery-swap">
     <span className="gallery-margin">{active.category}<br/><span>{active.project?.date||'An ongoing practice'}</span></span>
     <div className="gallery-object">
      <CardSwap cards={filtered.map(item=>({id:item.id,title:item.title,src:item.image}))} activeId={active.id} onSelect={setSelected} renderMedia={(card,front)=>{
       const item=filtered.find(x=>x.id===card.id)!;
       return item.video||item.project?.video?<ProjectFilmPreview src={(item.video||item.project?.video)!} poster={item.image} title={item.title} enabled={front&&!detail}/>:item.image?<img className="csw-photo" draggable={false} src={item.image} alt={item.title}/>:<div className="diffusion-art"><span>Ideas,<br/>taking shape.</span><small>SCREENSHOT FORTHCOMING</small></div>;
      }}/>
      <div className="gallery-caption" aria-live="polite"><span>{active.tag}</span><h2>{activeCase?.title ?? active.title}</h2><p>{activeCase?.summary ?? active.description}</p></div>
      <button className="csw-open" onClick={()=>open(active)} aria-label={activeCase ? `阅读案例：${activeCase.title}` : `Open ${active.title}`}>{activeCase?'阅读案例':active.video||active.project?.video?'Play film':'Open project'} <ArrowUpRight size={13}/></button>
      <div className="gallery-navigation"><button aria-label="Previous project" onClick={()=>browse(-1)}><ArrowLeft size={17}/></button><span>{String(index+1).padStart(2,'0')} <i>/</i> {String(filtered.length).padStart(2,'0')}</span><button aria-label="Next project" onClick={()=>browse(1)}><ArrowRight size={17}/></button></div>
     </div><span className="gallery-hint">Drag to browse.<br/>Click to swap cards.</span>
    </div>}
   </section>}
   {page==='Photography'&&<Photography/>}
   {page==='About'&&<section className="editorial-about"><div className="about-heading"><span>A NOTE ABOUT ME</span><h1>Curiosity,<br/><em>put to work.</em></h1></div><figure><img src={photo} alt="Xinyi Kou — editorial portrait"/><figcaption>Xinyi Kou / also known as Sink</figcaption></figure><div className="about-letter"><p>我是寇欣怡，曾参与汽车经销商管理系统（DMS）的业务需求梳理和问题排查。</p><p>在制造业 AI 项目里，我说明场景、目标和预期流程，借助 AI 实现想法，再试用和检查结果。</p><p>正在探索<br/>我也关注脑机接口，想了解人如何表达意图、理解反馈并保留控制权。</p><div className="about-socials" aria-label="Social media">
<a href="https://x.com/Shin_Kouuu" target="_blank" rel="noopener noreferrer" aria-label="X — opens in a new tab"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.8-8.9L.8 2h6.5l5.8 7.7L18.9 2ZM17.8 20h1.7L6.4 3.9H4.5L17.8 20Z"/></svg><span>X<small>@Shin_Kouuu</small></span><ArrowUpRight size={16}/></a>
<a href="https://www.linkedin.com/in/xinyi-kou-12a732334" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn — opens in a new tab"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor"/><circle cx="6.9" cy="7" r="1.4" fill="var(--paper)"/><path fill="var(--paper)" d="M5.7 10h2.5v8H5.7zm4.4 0h2.4v1.1c.6-.9 1.5-1.4 2.7-1.4 2.4 0 3.1 1.5 3.1 3.6V18h-2.5v-4.2c0-1.1-.1-2-1.5-2s-1.7 1-1.7 2V18h-2.5z"/></svg><span>LinkedIn<small>Xinyi Kou</small></span><ArrowUpRight size={16}/></a>
<a href="https://www.xiaohongshu.com/user/profile/6619e1c70000000003032101" target="_blank" rel="noopener noreferrer" aria-label="Xiaohongshu — opens in a new tab"><svg className="rednote-icon" viewBox="0 0 40 24" aria-hidden="true"><text x="20" y="17" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" fontFamily="Noto Sans SC,Microsoft YaHei,sans-serif">小红书</text></svg><span>Xiaohongshu<small>Rednote</small></span><ArrowUpRight size={16}/></a>
</div><details><summary>A few chapters along the way +</summary>{timelineEntries.map(t=><div className="journal-timeline" key={t.title}><small>{t.year}</small><p>{t.title}</p></div>)}</details></div></section>}
  </motion.main>
  <footer className="journal-footer"><span>© 2026 Sink</span><span>Thoughtfully made. Always in progress.</span><button onClick={()=>go(page==='Home'?'Work':'Home')}>{page==='Home'?'Take a look ↗':'Back to the beginning ↗'}</button></footer>
  <dialog ref={contactDialog} className="contact-dialog" aria-labelledby="contact-title" onClick={e=>{if(e.target===e.currentTarget)contactDialog.current?.close();}}><button className="contact-close" autoFocus aria-label="Close contact" onClick={()=>contactDialog.current?.close()}><X size={20}/></button><span className="contact-eyebrow">A CONVERSATION STARTS HERE</span><h2 id="contact-title">Say hello.</h2><a className="contact-email" href="mailto:sink@163.com">sink@163.com <ArrowUpRight size={24}/></a><p>欢迎来信聊聊具体项目、岗位或合作机会。</p></dialog>
  <dialog ref={dialog} className="detail-dialog journal-dialog" aria-labelledby="project-title" onCancel={e=>{e.preventDefault();void close();}} onClose={()=>setDetail(null)} onClick={e=>{if(e.target===e.currentTarget)close();}}>{detail&&<><div className="detail-header"><span className="mono">{detail.tag}</span><button autoFocus aria-label="Close project" onClick={close}><X size={21}/></button></div><h2 id="project-title">{detailCase?.title ?? detail.title}</h2><p>{detailCase?.summary ?? detail.description}</p>
    {detailCase && <section className="case-story" aria-label="案例说明">
     <h3>我参与的工作</h3><p>{detailCase.role}</p>
     <h3>方案中的取舍</h3><p>{detailCase.decision}</p>
     <h3>当前进展</h3><p>{detailCase.status}</p>
    </section>}
    {detail.project?<ProjectCaseViewer key={detail.id} project={detail.project}/>:detail.video?<div className="agent-film-detail"><video src={detail.video} poster={detail.image} controls playsInline preload="metadata" aria-label={`${detail.title} demonstration video`}/><ul>{detail.notes.map(n=><li key={n}>{n}</li>)}</ul></div>:<><button className="screenshot-zoom" onClick={()=>setZoom(!zoom)} disabled={!detail.image}>{detail.image?(zoom?'Fit to window ↙':'View image detail ↗'):'Original screenshot forthcoming'}</button>{detail.image?<div className={`evidence-image ${zoom?'evidence-zoomed':''}`}><img src={detail.image} alt={`${detail.title} — original screenshot`}/></div>:<div className="diffusion-art detail-diffusion"><span>Ideas, taking shape.</span></div>}<ul>{detail.notes.map(n=><li key={n}>{n}</li>)}</ul></>}</>}</dialog>
 </div>;
}


