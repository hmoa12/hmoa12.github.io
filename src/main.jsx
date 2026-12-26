import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Star,User,LayoutGrid,Diamond,Heart,ArrowUpRight,X} from 'lucide-react'
import '@fontsource-variable/inter'
import '@fontsource/jersey-10'
import '@fontsource/covered-by-your-grace'
import '@fontsource/ibm-plex-mono/600.css'
import './style.css'
import p from './profile'
import en from './locales/en.json'
import de from './locales/de.json'

const languages={en,de}
const ids=['home','about','projects','play']
const icons=[Star,User,LayoutGrid,Diamond]
const colors=['#ffce48','#16b57e','#fc609d','#3458dc']
const photo=file=>import.meta.env.BASE_URL+'photos/'+file
function App(){
 const [lang,setLang]=useState(localStorage.getItem('language')==='de'?'de':'en')
 const [active,setActive]=useState(0)
 const [folder,setFolder]=useState(0)
 const project=p.projects[folder]
 const [selected,select]=useState(null)
 const modal=useRef()
 const t=languages[lang]
 const mail='mailto:'+p.email
 useEffect(()=>{
   localStorage.setItem('language',lang)
   document.documentElement.lang=lang
   document.title=p.name+' — '+t.role
 },[lang,t])
 useEffect(()=>{
   function track(){
     setActive(ids.reduce((a,id,i)=>document.getElementById(id).getBoundingClientRect().top<=innerHeight*.35?i:a,0))
   }
   track()
   window.addEventListener('scroll',track)
   return ()=>window.removeEventListener('scroll',track)
 },[])
 return <>
 <header>
   <a className="logo" href="#home" aria-label={t.nav[0]}><svg viewBox="32 29 88 82" aria-hidden="true" fill="currentColor"><path d="M33 110 60 30H72L83 35 94 68 107 30H119L100 87 108 110H96L71 35 45 110Z"/></svg></a>
   <nav>{icons.map((Icon,i)=><a key={i} href={'#'+ids[i]} className={active===i?'active':''}><Icon fill="currentColor"/>{t.nav[i]}</a>)}</nav>
   <aside>
     <a aria-label="LinkedIn" href={p.socials.linkedin} target="_blank" rel="noopener noreferrer">
       <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
         <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M6.3 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8M4.6 9h3.4v10.6H4.6zM10 9v10.6h3.3v-5.3c0-3.4 3.6-3.5 3.6 0v5.3h3.3v-6c0-5.6-4.9-5.9-7-3.2V9z"/>
       </svg>
     </a>
     <a aria-label="GitHub" href={p.socials.github} target="_blank" rel="noopener noreferrer">
       <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
         <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 0 1 8 3.85c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.87 3.75-3.66 3.95.29.25.55.74.55 1.49v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/>
       </svg>
     </a>
     <a aria-label="Instagram" href={p.socials.instagram} target="_blank" rel="noopener noreferrer">
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
         <rect x="2" y="2" width="20" height="20" rx="6"/>
         <circle cx="12" cy="12" r="4.7"/>
         <circle cx="18" cy="6" r="1.35" fill="currentColor" stroke="none"/>
       </svg>
     </a>
   </aside>
   <button aria-label={t.language} className="switch" onClick={()=>setLang(lang==='en'?'de':'en')}>{lang==='en'?'DE':'EN'}</button>
   <a className="contact" href={mail}><Heart fill="currentColor"/>{t.contact}</a>
 </header>
 <main>
 <section id="home">
   <div className="intro">{t.intro}</div>
   <span className="tag left">{t.tags[0]}</span><span className="tag right">{t.tags[1]}</span>
   <h1 style={{'--letters':Math.max(5,p.name.length)}}><span>{p.name}</span></h1>
   <div className="status"><span>{t.role}</span>{t.status}<span>{p.location}</span></div>
   {p.photos.map((f,i)=><img key={i} className={'avatar a'+i} src={photo(f)} alt=""/>)}
   <h2>{t.headline[0]} <i className="target"/><br/>{t.headline[1]} <i className="flower">✿</i></h2>
   <a className="cta" href={mail}><ArrowUpRight/>{t.cta}</a>
 </section>
 <section id="about">
   <div className="label">{t.about}</div>
   <h3>{t.hello}</h3>
   {p.photos.map((file,i)=><figure className={'taped a'+i} key={i}><img src={photo(file)} alt=""/><figcaption>{t.captions[i]}</figcaption></figure>)}
   <p>{t.bio}</p>
   <div className="skills">{t.skills.map((s,i)=><div key={s} style={{'--color':colors[i]}}><span>{s}</span><span>{['✨','🎨','🧩','👀'][i]}</span></div>)}</div>
 </section>
 <section id="projects">
   <div className="folders" role="group" aria-label={t.nav[2]}>
     {p.projects.map(({id,color},i)=><button key={id} className="tab" style={{backgroundColor:color}}
       aria-pressed={folder===i} aria-controls="folder-content"
       onClick={()=>setFolder(i)}>
       <span aria-hidden="true">✦ </span>{t.project} {String(i+1).padStart(2,'0')}
     </button>)}
   </div>
   <article data-project={project.id} style={{backgroundColor:project.color}} id="folder-content" aria-live="polite">
   <div className="info">
    <h3>{project.name}</h3><p>{t.projects[project.id][0]}</p>
    {project.url ? (
      <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{t.projectLinks[project.id] || t.view} ↗</a>
    ) : (
      <button onClick={()=>{select(project);modal.current.showModal()}}>{t.view} ↗</button>
    )}
   </div>
   <div className="preview taped"><img src={photo(project.image)} alt={t.imageAlt[project.id] || ""}/></div>
 </article>
 </section>
 <section id="play"><h3>{t.nav[3]}</h3><p>{t.play}</p>
 {['#fff1c8','#d3f2e7','#ffe1ec','#e2ebff',''].map((c,i)=><button key={i} aria-label={c?t.play+' '+(i+1):t.reset} style={{background:colors[i]}} onClick={()=>document.body.style.backgroundColor=c}>{c?'':t.reset}</button>)}
 </section>
 <footer><a href={mail}>{p.email} ↗</a></footer>
 </main>
 <dialog ref={modal}><button aria-label={t.close} onClick={()=>modal.current.close()}><X/></button>
 {selected&&<><h2>{selected.name}</h2><img src={photo(selected.image)} alt=""/><p>{t.projects[selected.id][1]}</p></>}
 </dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
