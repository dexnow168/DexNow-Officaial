import React, { useMemo, useState, useEffect } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, Search, ChevronDown, ShieldCheck, Layers3, Zap, Globe2, BookOpen, Newspaper, CircleDot, ExternalLink, CalendarDays, Clock3, Share2, Github } from 'lucide-react'
import { posts, categoryLabels } from './posts'

const copy = {
  en: {
    navHome:'Home', navNews:'News', navAbout:'About', navDocs:'Documentation', navCommunity:'Community',
    eyebrow:'DECENTRALIZED TRADING ECOSYSTEM', heroTitle:'Trade with clarity.', heroAccent:'Build without boundaries.',
    heroText:'A public information hub for the DexNow ecosystem. Follow verified announcements, product updates, and ecosystem developments.',
    explore:'Explore updates', learn:'Discover DexNow', latest:'Latest updates', latestSub:'Official announcements and project information, in one place.',
    viewAll:'View all news', aboutEyebrow:'ABOUT DEXNOW', aboutTitle:'A clearer way to follow a decentralized exchange ecosystem.',
    aboutText:'DexNow is presented here through a transparent public information experience. This website brings together project updates and resources so the community can follow developments from a central location.',
    feature1:'Open information', feature1d:'Project news and notices presented in a clear, searchable format.',
    feature2:'Community-driven', feature2d:'A public-facing hub designed to keep community information accessible.',
    feature3:'Built for Web3', feature3d:'A responsive interface with direct paths to verified resources.',
    newsTitle:'News & announcements', newsSub:'Follow official notices, product progress, and ecosystem updates.',
    all:'All updates', search:'Search news...', newest:'Newest first', oldest:'Oldest first', read:'Read article', noResults:'No articles match your search.',
    back:'Back to news', share:'Share article', related:'More updates', subscribeTitle:'Stay informed', subscribeText:'Follow the official channels for verified updates and announcements.',
    docsTitle:'Documentation & resources', docsText:'Technical documentation and official resources will be linked here after their destinations are verified.',
    communityTitle:'Join the community', communityText:'Use verified official community links to follow discussions and project updates.',
    footerText:'Public information portal for the DexNow ecosystem.', disclaimer:'Information on this website is for general informational purposes. Verify contract addresses and official links before interacting with digital assets.',
    rights:'All rights reserved.', linkPending:'Link to be added', featured:'FEATURED UPDATE'
  },
  zh: {
    navHome:'首页', navNews:'新闻中心', navAbout:'关于项目', navDocs:'技术文档', navCommunity:'社区',
    eyebrow:'去中心化交易生态', heroTitle:'让交易信息更清晰。', heroAccent:'让生态连接更开放。',
    heroText:'DexNow 生态官方信息入口，集中查看经过核实的项目公告、产品动态与生态进展。',
    explore:'查看最新动态', learn:'了解 DexNow', latest:'最新动态', latestSub:'官方公告与项目资讯，集中发布与查阅。',
    viewAll:'查看全部新闻', aboutEyebrow:'关于 DEXNOW', aboutTitle:'以清晰透明的方式了解去中心化交易生态。',
    aboutText:'DexNow 官方网站致力于提供清晰、透明的公开信息体验，集中整理项目进展与相关资源，方便社区从统一入口了解项目动态。',
    feature1:'公开透明的信息', feature1d:'以清晰、可搜索的形式发布项目新闻与通知。',
    feature2:'面向社区', feature2d:'为社区提供持续、便捷的项目资讯入口。',
    feature3:'面向 Web3', feature3d:'响应式界面，连接经过核实的官方资源。',
    newsTitle:'新闻与官方公告', newsSub:'关注官方通知、产品进展与生态动态。',
    all:'全部动态', search:'搜索新闻...', newest:'最新优先', oldest:'最早优先', read:'阅读文章', noResults:'没有找到符合条件的文章。',
    back:'返回新闻列表', share:'分享文章', related:'更多动态', subscribeTitle:'关注官方动态', subscribeText:'通过经过核实的官方渠道获取最新公告与项目进展。',
    docsTitle:'技术文档与资源', docsText:'技术文档及官方资源入口将在确认链接后于此发布。',
    communityTitle:'加入社区', communityText:'请通过经过核实的官方社区链接关注讨论与项目动态。',
    footerText:'DexNow 生态公开信息发布平台。', disclaimer:'本网站信息仅供一般参考。与数字资产交互前，请务必核实合约地址及官方链接。',
    rights:'保留所有权利。', linkPending:'链接待补充', featured:'焦点动态'
  }
}

function App(){
  const [lang,setLang] = useState('zh')
  const [page,setPage] = useState('home')
  const [article,setArticle] = useState(null)
  const [filter,setFilter] = useState('all')
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('newest')
  const [menu,setMenu] = useState(false)
  const t = copy[lang]

  useEffect(()=>{
    const readHash=()=>{
      const h=window.location.hash.replace(/^#\/?/,'')
      if(h.startsWith('news/')){ setPage('article'); setArticle(h.slice(5)) }
      else if(h==='news'){setPage('news');setArticle(null)}
      else if(h==='about'){setPage('about');setArticle(null)}
      else {setPage('home');setArticle(null)}
    }
    readHash()
    window.addEventListener('hashchange',readHash)
    return ()=>window.removeEventListener('hashchange',readHash)
  },[])

  const go=(target)=>{window.location.hash=target==='home'?'#/':`#/${target}`;setMenu(false);window.scrollTo(0,0)}
  const ordered = useMemo(()=>{
    const q=query.trim().toLowerCase()
    return [...posts].filter(p=>(filter==='all'||p.category===filter) && (!q || [p.title[lang],p.excerpt[lang],p.title.en,p.title.zh].join(' ').toLowerCase().includes(q)))
      .sort((a,b)=>sort==='newest'?b.date.localeCompare(a.date):a.date.localeCompare(b.date))
  },[filter,query,sort,lang])
  const featured=posts.find(p=>p.featured)||posts[0]
  const current=posts.find(p=>p.id===article)
  const date=(d)=>new Date(d+'T00:00:00').toLocaleDateString(lang==='zh'?'zh-CN':'en-US',{year:'numeric',month:'short',day:'numeric'})
  const category=(c)=>categoryLabels[c]?.[lang]||c
  const openArticle=(id)=>go(`news/${id}`)
  const NewsCard=({post,large=false})=><article className={`news-card ${large?'featured-card':''}`} onClick={()=>openArticle(post.id)} tabIndex="0" onKeyDown={e=>e.key==='Enter'&&openArticle(post.id)}>
    <div className="card-top"><span className="tag">{category(post.category)}</span><span className="date"><CalendarDays size={13}/>{date(post.date)}</span></div>
    <h3>{post.title[lang]}</h3><p>{post.excerpt[lang]}</p>
    <button className="text-link" onClick={e=>{e.stopPropagation();openArticle(post.id)}}>{t.read}<ArrowUpRight size={16}/></button>
  </article>

  return <div className="app-shell">
    <header className="site-header"><div className="nav-wrap">
      <a className="brand" href="#/" onClick={()=>go('home')}><span className="brand-mark"><span/></span><span>DEX<span className="brand-light">NOW</span><small>DECENTRALIZED EXCHANGE</small></span></a>
      <nav className={menu?'nav-links open':'nav-links'}>
        <a className={page==='home'?'active':''} href="#/" onClick={()=>go('home')}>{t.navHome}</a>
        <a className={page==='news'||page==='article'?'active':''} href="#/news" onClick={()=>go('news')}>{t.navNews}</a>
        <a className={page==='about'?'active':''} href="#/about" onClick={()=>go('about')}>{t.navAbout}</a>
        <a href="#resources" onClick={()=>{setMenu(false);document.getElementById('resources')?.scrollIntoView({behavior:'smooth'})}}>{t.navDocs}</a>
        <a href="#community" onClick={()=>{setMenu(false);document.getElementById('community')?.scrollIntoView({behavior:'smooth'})}}>{t.navCommunity}</a>
      </nav>
      <div className="nav-actions"><button className="lang-btn" onClick={()=>setLang(lang==='zh'?'en':'zh')}><Globe2 size={15}/>{lang==='zh'?'EN':'中文'}<ChevronDown size={13}/></button><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
    </div></header>

    {page==='home'&&<main>
      <section className="hero"><div className="hero-grid"/><div className="container hero-content">
        <div className="eyebrow"><span className="pulse"/> {t.eyebrow}</div>
        <h1>{t.heroTitle}<br/><span>{t.heroAccent}</span></h1><p className="hero-copy">{t.heroText}</p>
        <div className="hero-actions"><button className="btn-primary" onClick={()=>go('news')}>{t.explore}<ArrowUpRight size={17}/></button><button className="btn-ghost" onClick={()=>go('about')}>{t.learn}<ArrowRight size={16}/></button></div>
        <div className="hero-bottom"><span><i/> PUBLIC INFORMATION</span><span>WEB3 / DEX / COMMUNITY</span></div>
      </div><div className="hero-orb"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core">D<span>.</span></div><div className="orb-caption">DEXNOW<br/>ECOSYSTEM</div></div></section>
      <section className="section container"><div className="section-heading"><div><div className="eyebrow">{t.latest}</div><h2>{t.latestSub}</h2></div><button className="text-link" onClick={()=>go('news')}>{t.viewAll}<ArrowUpRight size={16}/></button></div>
        <div className="news-grid">{posts.slice(0,3).map(p=><NewsCard key={p.id} post={p}/>)}</div></section>
      <AboutSection t={t} go={go}/>
      <Resources t={t}/>
    </main>}

    {page==='news'&&<main className="inner-page container"><div className="page-kicker">DEXNOW / NEWSROOM</div><div className="page-title-row"><div><div className="eyebrow">{t.navNews}</div><h1>{t.newsTitle}</h1><p>{t.newsSub}</p></div><div className="news-symbol"><Newspaper size={42}/></div></div>
      <div className="news-toolbar"><div className="filter-tabs"><button className={filter==='all'?'selected':''} onClick={()=>setFilter('all')}>{t.all}</button>{Object.keys(categoryLabels).map(k=><button key={k} className={filter===k?'selected':''} onClick={()=>setFilter(k)}>{category(k)}</button>)}</div>
      <div className="search-sort"><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">{t.newest}</option><option value="oldest">{t.oldest}</option></select></div></div>
      {ordered.length?<div className="news-grid">{ordered.map(p=><NewsCard key={p.id} post={p}/>)}</div>:<div className="empty-state">{t.noResults}</div>}
    </main>}

    {page==='article'&&<main className="article-page container">{current?<><button className="back-link" onClick={()=>go('news')}>← {t.back}</button><article className="article-body"><div className="page-kicker">DEXNOW / {category(current.category).toUpperCase()}</div><div className="article-meta"><span className="tag">{category(current.category)}</span><span><CalendarDays size={14}/>{date(current.date)}</span></div><h1>{current.title[lang]}</h1><p className="article-lead">{current.excerpt[lang]}</p><div className="article-rule"/>{current.body[lang].map((p,i)=><p className="article-paragraph" key={i}>{p}</p>)}<div className="article-bottom"><button className="btn-ghost" onClick={()=>go('news')}>← {t.back}</button><button className="btn-ghost" onClick={()=>navigator.share?navigator.share({title:current.title[lang],url:location.href}):navigator.clipboard?.writeText(location.href)}><Share2 size={16}/>{t.share}</button></div></article><section className="related"><h2>{t.related}</h2><div className="news-grid">{posts.filter(p=>p.id!==current.id).slice(0,2).map(p=><NewsCard key={p.id} post={p}/>)}</div></section></>:<div className="empty-state">Article not found. <button onClick={()=>go('news')}>{t.back}</button></div>}</main>}

    {page==='about'&&<main className="inner-page container"><div className="page-kicker">DEXNOW / ABOUT</div><div className="about-page-hero"><div className="eyebrow">{t.aboutEyebrow}</div><h1>{t.aboutTitle}</h1><p>{t.aboutText}</p></div><AboutSection t={t}/><Resources t={t}/></main>}
    <Footer t={t}/>
  </div>
}

function AboutSection({t,go}){return <section className="about-section"><div className="container about-layout"><div><div className="eyebrow">{t.aboutEyebrow}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><button className="text-link" onClick={()=>go?.('about')}>{t.learn}<ArrowUpRight size={16}/></button></div><div className="feature-stack"><Feature icon={<ShieldCheck/>} title={t.feature1} text={t.feature1d}/><Feature icon={<Layers3/>} title={t.feature2} text={t.feature2d}/><Feature icon={<Zap/>} title={t.feature3} text={t.feature3d}/></div></div></section>}
function Feature({icon,title,text}){return <div className="feature"><div className="feature-icon">{icon}</div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="feature-arrow" size={17}/></div>}
function Resources({t}){return <section className="section container resources" id="resources"><div className="section-heading"><div><div className="eyebrow">RESOURCES</div><h2>{t.docsTitle}</h2><p>{t.docsText}</p></div></div><div className="resource-grid"><div className="resource-card"><BookOpen/><h3>{t.navDocs}</h3><p>{t.docsText}</p><span className="pending">{t.linkPending}</span></div><div className="resource-card" id="community"><CircleDot/><h3>{t.communityTitle}</h3><p>{t.communityText}</p><span className="pending">{t.linkPending}</span></div></div></section>}
function Footer({t}){return <footer className="footer"><div className="container"><div className="footer-main"><div className="brand footer-brand"><span className="brand-mark"><span/></span><span>DEX<span className="brand-light">NOW</span><small>DECENTRALIZED EXCHANGE</small></span></div><p>{t.footerText}</p><div className="footer-nav"><a href="#/">Home</a><a href="#/news">News</a><a href="#/about">About</a></div></div><div className="footer-disclaimer">{t.disclaimer}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} DEXNOW. {t.rights}</span><span>BUILT FOR AN OPEN ECOSYSTEM</span></div></div></footer>}
export default App
