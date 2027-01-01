/* === scroll-progress === */
addEventListener('DOMContentLoaded',()=>{
  const progressBar=document.querySelector('.scroll-progress');
  function updateProgress(){if(!progressBar)return;const max=document.documentElement.scrollHeight-innerHeight;progressBar.style.transform=`scaleX(${max>0?scrollY/max:0})`}
  addEventListener('scroll',updateProgress,{passive:true});
  addEventListener('resize',updateProgress);
  updateProgress();
});

/* === script-1 === */
// Premium opening loader.
const pageLoader=document.getElementById('page-loader');
const loaderStarted=performance.now();
const reducedLoaderMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const minimumLoaderTime=reducedLoaderMotion?250:1650;
const loaderDots=document.querySelector('.loader-dots');
let loaderDotStep=1;
let loaderDotTimer=null;
document.body.classList.add('loader-active');
if(loaderDots&&!reducedLoaderMotion){
  loaderDotTimer=setInterval(()=>{
    loaderDotStep=loaderDotStep%3+1;
    loaderDots.textContent='.'.repeat(loaderDotStep);
  },360);
}
function dismissPageLoader(){
  if(!pageLoader)return;
  const remaining=Math.max(0,minimumLoaderTime-(performance.now()-loaderStarted));
  setTimeout(()=>{
    if(loaderDotTimer)clearInterval(loaderDotTimer);
    pageLoader.classList.add('is-hidden');
    requestAnimationFrame(()=>document.body.classList.remove('loader-active'));
    pageLoader.addEventListener('transitionend',()=>pageLoader.remove(),{once:true});
  },remaining);
}
if(document.readyState==='complete')dismissPageLoader();
else window.addEventListener('load',dismissPageLoader,{once:true});
const themeToggle=document.getElementById('theme-toggle');
const themeLabel=document.getElementById('theme-label');
function syncThemeControl(){
  const dark=document.documentElement.dataset.theme==='dark';
  const action=dark?'Switch to light mode':'Switch to dark mode';
  themeToggle.setAttribute('aria-label',action);
  themeToggle.title=action;
  themeLabel.textContent=action;
  themeToggle.setAttribute('aria-pressed',String(dark));
}
themeToggle.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{
    window.localStorage.setItem('portfolio-theme',next);
  }catch(error){
    // Keep the switch functional when storage is blocked by a sandboxed preview.
  }
  syncThemeControl();
});
syncThemeControl();

// Prevent mobile browsers from retaining a highlighted/focused toggle after a tap.
themeToggle.addEventListener('pointerup',event=>{
  if(event.pointerType==='mouse')return;
  requestAnimationFrame(()=>themeToggle.blur());
});

const experienceCount=document.getElementById('experience-count');
if(experienceCount){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    experienceCount.textContent='8+';
  }else{
    const finalExperience=8;
    const duration=1200;
    const start=performance.now();
    function updateExperienceCount(now){
      const progress=Math.min((now-start)/duration,1);
      const eased=1-Math.pow(1-progress,3);
      const value=Math.max(1,Math.min(finalExperience,Math.floor(eased*(finalExperience+1))));
      experienceCount.textContent=`${value}+`;
      if(progress<1)requestAnimationFrame(updateExperienceCount);
    }
    requestAnimationFrame(updateExperienceCount);
  }
}

const quotes=[
{primary:"Creating content where",accent:"clarity meets purpose."},
{primary:"Turning complex systems into",accent:"clear, useful knowledge."},
{primary:"Transforming product expertise into",accent:"confident user action."},
{primary:"Designing learning that makes",accent:"difficult ideas easier."},
{primary:"Using AI to make knowledge",accent:"clearer and smarter."},
{primary:"Simplifying technology through",accent:"content and intelligence."},
{primary:"Bridging technology,",accent:"intelligence, and learning."},
{primary:"Creating content that makes technology",accent:"easier to learn."},
{primary:"Designing learning experiences",accent:"powered by AI."}
];
const target=document.querySelector('.quote-text');let qi=0,ci=0,typingTimer,rotationTimer;
function renderQuote(quote,visibleChars){
  const primaryLength=quote.primary.length;
  const primaryText=quote.primary.slice(0,Math.min(visibleChars,primaryLength));
  const separator=visibleChars>primaryLength?' ':'';
  const accentText=quote.accent.slice(0,Math.max(0,visibleChars-primaryLength-1));
  target.innerHTML=`<span class="quote-primary">${primaryText}</span>${separator}<span class="quote-accent">${accentText}</span>`;
}
function typeQuote(){const quote=quotes[qi];const fullLength=quote.primary.length+1+quote.accent.length;renderQuote(quote,ci);if(ci<fullLength){ci++;typingTimer=setTimeout(typeQuote,24)}else{rotationTimer=setTimeout(changeQuote,1700)}}
function changeQuote(){target.classList.add('is-changing');setTimeout(()=>{qi=(qi+1)%quotes.length;ci=0;target.innerHTML="";target.classList.remove('is-changing');typeQuote()},300)}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){renderQuote(quotes[0],quotes[0].primary.length+1+quotes[0].accent.length)}else{target.innerHTML="";typeQuote()}
const cursorGlow=document.querySelector('.cursor-glow');
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.addEventListener('pointermove',e=>{cursorGlow.style.setProperty('--cursor-x',e.clientX+'px');cursorGlow.style.setProperty('--cursor-y',e.clientY+'px');cursorGlow.classList.add('active')});document.addEventListener('pointerleave',()=>cursorGlow.classList.remove('active'))}
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const backToTop=document.querySelector('.back-to-top');
backToTop.addEventListener('click',event=>{
  event.preventDefault();
  const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  window.scrollTo({top:0,left:0,behavior});
  document.documentElement.scrollTop=0;
  document.body.scrollTop=0;
  history.replaceState(null,'',window.location.pathname+window.location.search);
});
const contactNav=document.querySelector('.nav-cta[href="#contact"]');contactNav.addEventListener('click',()=>{contactNav.classList.remove('contact-click');void contactNav.offsetWidth;contactNav.classList.add('contact-click');setTimeout(()=>contactNav.classList.remove('contact-click'),450)});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-nav');function setMenuState(open){nav.classList.toggle('open',open);menu.classList.toggle('is-open',open);document.body.classList.toggle('mobile-menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')}menu.addEventListener('click',()=>setMenuState(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuState(false)));
document.addEventListener('click',event=>{if(document.body.classList.contains('mobile-menu-open')&&!nav.contains(event.target)&&!menu.contains(event.target))setMenuState(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('mobile-menu-open')){setMenuState(false);menu.focus()}});
let menuResizeFrame;function syncMenuToViewport(){cancelAnimationFrame(menuResizeFrame);menuResizeFrame=requestAnimationFrame(()=>{if(window.innerWidth>1024)setMenuState(false)})}window.addEventListener('resize',syncMenuToViewport);window.addEventListener('orientationchange',syncMenuToViewport);if(window.visualViewport)window.visualViewport.addEventListener('resize',syncMenuToViewport);

// Quick, subtle word pop-up for the five key section statements.
const motionHeadings=[
  document.querySelector('#about .section-heading h2'),
  document.querySelector('#industry-journey-title'),
  document.querySelector('#experience .section-heading h2'),
  document.querySelector('#impact .section-heading h2'),
  document.querySelector('#skills .section-heading h2'),
  document.querySelector('#certifications-title'),
  document.querySelector('.cert-ref-apply-title strong'),
  document.querySelector('#workflow-samples .section-heading h1'),
  document.querySelector('#case-studies .section-heading h1'),
  document.querySelector('#case-studies .case-bridge h2'),
  document.querySelector('#expertise .expertise-heading h2'),
  document.querySelector('#documentation-approach-title'),
  document.querySelector('#contact .contact-intro h2')
].filter(Boolean);
motionHeadings.forEach(heading=>{
  const label=heading.textContent.trim();
  let wordIndex=0;
  const textNodes=[];
  const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())textNodes.push(walker.currentNode);
  textNodes.forEach(node=>{
    const fragment=document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(part=>{
      if(!part)return;
      if(/\s+/.test(part)){
        fragment.appendChild(document.createTextNode(part));
      }else{
        const mask=document.createElement('span');
        mask.className='motion-word-mask';
        mask.setAttribute('aria-hidden','true');
        const word=document.createElement('span');
        word.className='motion-word';
        word.style.setProperty('--word-index',wordIndex++);
        word.textContent=part;
        mask.appendChild(word);
        fragment.appendChild(mask);
      }
    });
    node.replaceWith(fragment);
  });
  heading.setAttribute('aria-label',label);
  heading.classList.add('motion-heading');
});
const motionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('motion-visible');motionObserver.unobserve(entry.target)}
}),{threshold:.35});
motionHeadings.forEach(heading=>motionObserver.observe(heading));
document.querySelector('.contact-inner')?.classList.add('motion-ready');
const contactForm=document.getElementById('contact-form');
contactForm?.addEventListener('submit',event=>{
  event.preventDefault();
  if(!contactForm.reportValidity())return;
  const data=new FormData(contactForm);
  const name=String(data.get('name')||'').trim();
  const email=String(data.get('email')||'').trim();
  const subject=String(data.get('subject')||'').trim();
  const message=String(data.get('message')||'').trim();
  const body=`Hello Jahid,\n\n${message}\n\nRegards,\n${name}\n${email}`;
  window.location.href=`mailto:jahid.iftikar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});


// Expertise tags: assign a fresh, restrained color mix on every hover or keyboard focus.
const expertiseTagPalettes=[
{bg:'#e3f1ec',ink:'#316f60',border:'#c7dfd6'},{bg:'#e8edf5',ink:'#526f8f',border:'#d1dae7'},
{bg:'#f2e7ec',ink:'#8a5c70',border:'#e2cfd8'},{bg:'#f6eadf',ink:'#936952',border:'#e7d3c1'},
{bg:'#f3edcf',ink:'#887326',border:'#e4d89f'},{bg:'#e7efe3',ink:'#587451',border:'#cfdfc8'},
{bg:'#ece8f3',ink:'#705f83',border:'#d8d0e4'},{bg:'#e2f0f1',ink:'#3f7478',border:'#c8dfe1'}];
function shuffleExpertisePalette(card){
 const tags=[...card.querySelectorAll('.expertise-tags span')];
 const colors=[...expertiseTagPalettes].sort(()=>Math.random()-.5);
 tags.forEach((tag,index)=>{const color=colors[index%colors.length];tag.style.setProperty('--tag-bg',color.bg);tag.style.setProperty('--tag-ink',color.ink);tag.style.setProperty('--tag-border',color.border);});
}
document.querySelectorAll('.expertise-card').forEach(card=>{
  card.addEventListener('mouseenter',()=>shuffleExpertisePalette(card));
  card.addEventListener('focusin',()=>shuffleExpertisePalette(card));
  card.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse')return;
    document.querySelectorAll('.expertise-card.is-touch-active').forEach(activeCard=>{
      if(activeCard!==card)activeCard.classList.remove('is-touch-active');
    });
    shuffleExpertisePalette(card);
    card.classList.add('is-touch-active');
  },{passive:true});
});

// Clear the active Expertise animation when tapping outside an Expertise card.
document.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse')return;
  if(event.target.closest('.expertise-card'))return;
  document.querySelectorAll('.expertise-card.is-touch-active').forEach(card=>card.classList.remove('is-touch-active'));
},{passive:true});

// Interactive Skill Set: category switching, search, and proficiency animation.
const skillSetData=[
 {name:'Technical Authoring',accent:'#009b77',icon:'<path d="m5.5 18.5 1.2-4.4L16.9 3.9l3.2 3.2L9.9 17.3l-4.4 1.2Z"/><path d="m14.8 6 3.2 3.2M5.5 18.5l4.4-1.2"/>',tools:[['FrameMaker',90],['MadCap Flare',85],['RoboHelp',80],['Oxygen XML Author',75],['Confluence',85],['Arbortext Editor',75]]},
 {name:'Structured Content',accent:'#7b8950',icon:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',tools:[['DITA',80],['XML',85],['Markdown',90],['Docs-as-Code',75]]},
 {name:'Web Development',accent:'#2878d0',icon:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',tools:[['HTML',80],['CSS',75],['VS Code',85]]},
 {name:'Multimedia',accent:'#c94f83',icon:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',tools:[['Adobe Captivate',90],['Camtasia',85],['Storyboarding',85],['Snagit',80],['Canva',80],['Photoshop',70],['draw.io',80]]},
 {name:'Cloud and DevOps',accent:'#00a9bd',icon:'<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 18Z"/>',tools:[['Azure DevOps',85],['Jira',80],['Git',75],['GitLab',75],['SourceTree',70]]},
 {name:'AI Workflows',accent:'#8e52c7',icon:'<path d="M9 4a3 3 0 0 0-3 3v2a3 3 0 0 0 0 6v2a3 3 0 0 0 3 3M15 4a3 3 0 0 1 3 3v2a3 3 0 0 1 0 6v2a3 3 0 0 1-3 3M12 3v18"/><path d="M9 8h3M12 16h3"/>',tools:[['Microsoft Copilot',90],['Ollama',85],['Claude',90],['Large Language Models',85],['Generative AI',90]]},
 {name:'Additional Tools',accent:'#d9822b',icon:'<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5z"/><path d="M16.5 13.5v6M13.5 16.5h6"/>',tools:[['MS Office',90],['SAP',60],['Docebo',75],['Linux',65]]}
];
const skillCategoryGrid=document.getElementById('skill-category-grid');
const skillToolsList=document.getElementById('skill-tools-list');
const skillToolsTitle=document.getElementById('skill-tools-title');
const skillToolsCount=document.getElementById('skill-tools-count');
const skillEmptyState=document.getElementById('skill-empty-state');
const skillSearch=document.getElementById('skill-search');
const skillSearchClear=document.getElementById('skill-search-clear');
let activeSkillCategory=0;
function renderSkillCategories(query=''){
 if(!skillCategoryGrid)return;
 const needle=query.trim().toLowerCase();
 skillCategoryGrid.innerHTML=skillSetData.map((category,index)=>{
   const match=!needle||category.name.toLowerCase().includes(needle)||category.tools.some(([tool])=>tool.toLowerCase().includes(needle));
   return `<button type="button" class="skill-category-card${index===activeSkillCategory?' is-active':''}" data-skill-index="${index}" role="tab" aria-selected="${index===activeSkillCategory}" tabindex="${index===activeSkillCategory?0:-1}" aria-controls="skill-tools-list" style="--skill-accent:${category.accent}"${match?'':' hidden'}><span class="skill-category-icon"><svg aria-hidden="true" viewBox="0 0 24 24">${category.icon}</svg></span><span class="skill-category-copy"><span class="skill-category-name">${category.name}</span><span class="skill-category-meta">${category.tools.length} tools</span></span><span class="skill-category-arrow" aria-hidden="true">›</span></button>`;
 }).join('');
 skillCategoryGrid.querySelectorAll('.skill-category-card').forEach(button=>{
  button.addEventListener('click',()=>{activeSkillCategory=Number(button.dataset.skillIndex);renderSkillCategories(skillSearch?.value||'');renderSkillTools();});
  button.addEventListener('keydown',event=>{
    if(!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(event.key))return;
    const visible=[...skillCategoryGrid.querySelectorAll('.skill-category-card:not([hidden])')];
    if(!visible.length)return;
    event.preventDefault();
    const position=visible.findIndex(item=>item.dataset.skillIndex===button.dataset.skillIndex);
    const next=event.key==='Home'?0:event.key==='End'?visible.length-1:
      (position+(event.key==='ArrowRight'||event.key==='ArrowDown'?1:-1)+visible.length)%visible.length;
    activeSkillCategory=Number(visible[next].dataset.skillIndex);
    renderSkillCategories(skillSearch?.value||'');renderSkillTools();
    skillCategoryGrid.querySelector(`.skill-category-card[data-skill-index="${activeSkillCategory}"]`)?.focus();
  });
});
}
let skillProgressAnimationId=0;
function animateSkillProgress(){
 const animationId=++skillProgressAnimationId;
 const items=[...skillToolsList.querySelectorAll('.skill-tool')].map(item=>({
   bar:item.querySelector('.skill-progress-bar'),
   track:item.querySelector('.skill-progress'),
   value:item.querySelector('.skill-tool-value'),
   target:Number(item.querySelector('.skill-tool-value')?.dataset.level||0)
 }));
 items.forEach(({value})=>{if(value)value.textContent='0%';});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(animationId!==skillProgressAnimationId)return;
   items.forEach(({bar})=>bar?.classList.add('is-animated'));
   const updateCounter=()=>{
     if(animationId!==skillProgressAnimationId)return;
     let complete=true;
     items.forEach(({bar,track,value,target})=>{
       if(!bar||!track||!value)return;
       const trackWidth=track.getBoundingClientRect().width;
       const barWidth=bar.getBoundingClientRect().width;
       const current=trackWidth>0?Math.min(target,Math.round((barWidth/trackWidth)*100)):target;
       value.textContent=`${current}%`;
       if(current<target)complete=false;
     });
     if(!complete)requestAnimationFrame(updateCounter);
     else items.forEach(({value,target})=>{if(value)value.textContent=`${target}%`;});
   };
   requestAnimationFrame(updateCounter);
 }));
}
function renderSkillTools(){
 if(!skillToolsList)return;
 const category=skillSetData[activeSkillCategory];
 const needle=(skillSearch?.value||'').trim().toLowerCase();
 const tools=category.tools.filter(([tool])=>!needle||tool.toLowerCase().includes(needle)||category.name.toLowerCase().includes(needle));
 skillToolsTitle.textContent=category.name;
 skillToolsCount.textContent=`${tools.length} ${tools.length===1?'tool':'tools'}`;
 skillToolsList.style.setProperty('--skill-accent',category.accent);
 skillToolsList.innerHTML=tools.map(([tool,level])=>`<div class="skill-tool"><div class="skill-tool-top"><span class="skill-tool-name">${tool}</span><span class="skill-tool-value" data-level="${level}">0%</span></div><div class="skill-progress" role="progressbar" aria-label="${tool} proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}"><div class="skill-progress-bar" style="--level:${level}%;--skill-accent:${category.accent}"></div></div></div>`).join('');
 skillEmptyState.hidden=tools.length>0;
 animateSkillProgress();
}
function handleSkillSearch(){
 const query=skillSearch.value.trim();
 skillSearchClear.hidden=!query;
 if(query){
   const firstMatch=skillSetData.findIndex(category=>category.name.toLowerCase().includes(query.toLowerCase())||category.tools.some(([tool])=>tool.toLowerCase().includes(query.toLowerCase())));
   if(firstMatch>=0)activeSkillCategory=firstMatch;
 }
 renderSkillCategories(query);renderSkillTools();
}
skillSearch?.addEventListener('input',handleSkillSearch);
skillSearchClear?.addEventListener('click',()=>{skillSearch.value='';skillSearchClear.hidden=true;activeSkillCategory=0;renderSkillCategories();renderSkillTools();skillSearch.focus();});
renderSkillCategories();renderSkillTools();

// Mobile touch interactions: keep Skill Set dots and certification icons active while scrolling.
document.querySelectorAll('.skills-cloud span').forEach(skill=>{
  skill.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse')return;
    document.querySelectorAll('.skills-cloud span.is-touch-active').forEach(active=>{if(active!==skill)active.classList.remove('is-touch-active')});
    skill.classList.remove('is-touch-active');
    void skill.offsetWidth;
    skill.classList.add('is-touch-active');
  },{passive:true});
});
document.querySelectorAll('.certification-card').forEach(card=>{
  card.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse')return;
    document.querySelectorAll('.certification-card.is-touch-active').forEach(active=>{if(active!==card)active.classList.remove('is-touch-active')});
    card.classList.remove('is-touch-active');
    void card.offsetWidth;
    card.classList.add('is-touch-active');
  },{passive:true});
});
// Clear mobile touch animations when the user taps outside the interactive cards.
document.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse')return;
  if(event.target.closest('.skills-cloud span, .certification-card'))return;
  document.querySelectorAll('.skills-cloud span.is-touch-active, .certification-card.is-touch-active').forEach(active=>{
    active.classList.remove('is-touch-active');
  });
},{passive:true});
// Toolkit code editor: reveal once, then cycle a restrained teal highlight.
const codeEditor=document.querySelector('.code-editor-card');
if(codeEditor){
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const functions=[...codeEditor.querySelectorAll('.code-function')];
  let highlightIndex=0;
  const setHighlight=()=>{
    functions.forEach((item,index)=>item.classList.toggle('is-highlighted',index===highlightIndex));
    highlightIndex=(highlightIndex+1)%functions.length;
  };
  if(reducedMotion){
    codeEditor.classList.add('is-active','is-complete');
    functions.at(-1)?.classList.add('is-highlighted');
  }else{
    let highlightTimer=null;
    let revealTimer=null;
    let hasRevealed=false;
    let isVisible=false;
    const stopHighlight=()=>{
      if(highlightTimer!==null){clearInterval(highlightTimer);highlightTimer=null;}
    };
    const startHighlight=()=>{
      if(!hasRevealed||!isVisible||document.hidden||highlightTimer!==null)return;
      highlightTimer=setInterval(setHighlight,1850);
    };
    const codeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      isVisible=entry.isIntersecting;
      if(!isVisible){stopHighlight();return;}
      codeEditor.classList.add('is-active');
      if(!hasRevealed&&revealTimer===null){
        revealTimer=setTimeout(()=>{
          revealTimer=null;
          hasRevealed=true;
          codeEditor.classList.add('is-complete');
          setHighlight();
          startHighlight();
        },1450);
      }else{
        startHighlight();
      }
    }),{threshold:.35});
    document.addEventListener('visibilitychange',()=>document.hidden?stopHighlight():startHighlight());
    codeObserver.observe(codeEditor);
  }
}


// Navigation views: reuse existing sections and show only the selected content group.
const portfolioSections=[...document.querySelectorAll('main > section')];
const viewGroups={
  home:['home','about','expertise','contact'],
  about:['home','about','expertise','contact'],
  'industry-experience':['experience','impact'],
  'skill-set':['skills'],
  'workflow-samples':['workflow-samples'],
  'case-studies':['case-studies'],
  resume:['resume'],
  contact:['home','about','expertise','contact']
};
const dropdown=document.querySelector('.nav-dropdown');
const dropdownToggle=document.querySelector('.nav-dropdown-toggle');
function setDropdown(open){
  if(!dropdown||!dropdownToggle)return;
  dropdown.classList.toggle('open',open);
  dropdownToggle.setAttribute('aria-expanded',String(open));
}
dropdownToggle?.addEventListener('click',event=>{event.stopPropagation();setDropdown(!dropdown.classList.contains('open'))});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-dropdown'))setDropdown(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){setDropdown(false);dropdownToggle?.focus()}});
function normalizeView(id){
  if(id==='experience'||id==='impact')return 'industry-experience';
  if(id==='skills')return 'skill-set';
  if(id==='expertise')return 'about';
  return viewGroups[id]?id:'home';
}
function showPortfolioView(requested,{updateHistory=true,manageFocus=true}={}){
  const view=normalizeView(requested);
  document.body.dataset.portfolioView=view;
  const visible=new Set(viewGroups[view]);
  portfolioSections.forEach(section=>{
    const show=visible.has(section.id);
    section.classList.toggle('view-hidden',!show);
    section.hidden=!show;
    section.classList.remove('view-enter');
    if(show){
      section.querySelectorAll('.motion-heading').forEach(h=>{
        h.classList.remove('motion-visible');
        motionObserver.unobserve(h);
        motionObserver.observe(h);
      });
      void section.offsetWidth;
      section.classList.add('view-enter');
    }
  });
  document.querySelectorAll('.site-nav [data-view]').forEach(control=>{
    const active=control.dataset.view===view;
    control.classList.toggle('is-active',active);
    if(active)control.setAttribute('aria-current','page');else control.removeAttribute('aria-current');
  });
  dropdown?.classList.toggle('is-active',['industry-experience','skill-set','workflow-samples','case-studies'].includes(view));
  setDropdown(false);setMenuState(false);
  const canonicalHash={
    'industry-experience':'experience',
    'skill-set':'skills'
  }[view]||view;
  if(updateHistory&&location.hash!==`#${canonicalHash}`){
    history.pushState({portfolioView:view},'',`#${canonicalHash}`);
  }
  requestAnimationFrame(()=>{
    window.scrollTo({top:0,left:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    visible.forEach(id=>document.getElementById(id)?.querySelectorAll('.reveal:not(.visible)').forEach(el=>el.classList.add('visible')));
    if(manageFocus){
      const primarySection=document.getElementById([...visible][0]);
      const focusTarget=primarySection?.querySelector('h1,h2,[role=heading]')||primarySection;
      if(focusTarget){
        if(!focusTarget.hasAttribute('tabindex'))focusTarget.setAttribute('tabindex','-1');
        focusTarget.focus({preventScroll:true});
      }
    }
  });
}
document.querySelectorAll('.site-nav [data-view]').forEach(control=>control.addEventListener('click',event=>{
  event.preventDefault();
  const requestedView=control.dataset.view;
  showPortfolioView(requestedView);
  if(requestedView==='about'||requestedView==='contact'){
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const targetSection=document.getElementById(requestedView==='contact'?'contact':'about');
      if(!targetSection)return;
      const headerHeight=document.querySelector('.site-header')?.offsetHeight||0;
      const targetElement=requestedView==='about'?(targetSection.querySelector('.section-heading')||targetSection):targetSection;
      const desiredGap=requestedView==='about'?(matchMedia('(max-width:600px)').matches?28:40):18;
      const targetTop=targetElement.getBoundingClientRect().top+window.scrollY-headerHeight-desiredGap;
      window.scrollTo({top:Math.max(0,targetTop),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }));
  }
}));
document.querySelectorAll('.hero a[href="#experience"]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();showPortfolioView('industry-experience')}));
document.querySelector('.brand')?.addEventListener('click',event=>{event.preventDefault();showPortfolioView('home')});
document.getElementById('back-to-portfolio-btn')?.addEventListener('click',()=>showPortfolioView('home'));

document.querySelectorAll('.case-studies-link').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  showPortfolioView('case-studies');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const target=document.getElementById('case-studies');
    if(!target)return;
    const headerHeight=document.querySelector('.site-header')?.offsetHeight||0;
    const targetTop=target.getBoundingClientRect().top+window.scrollY-headerHeight;
    window.scrollTo({top:Math.max(0,targetTop),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }));
}));
document.querySelectorAll('.workflow-architecture-link:not(.case-studies-link)').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  showPortfolioView('workflow-samples');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const target=document.getElementById('workflow-sample-title');
    if(!target)return;
    const headerHeight=document.querySelector('.site-header')?.offsetHeight||0;
    const targetTop=target.getBoundingClientRect().top+window.scrollY-headerHeight-24;
    window.scrollTo({top:Math.max(0,targetTop),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    target.closest('.workflow-sample')?.classList.add('visible');
  }));
}));
window.addEventListener('popstate',()=>showPortfolioView(location.hash.slice(1),{updateHistory:false}));
showPortfolioView(location.hash.slice(1),{updateHistory:false,manageFocus:false});
if(location.hash==='#about'){
  window.addEventListener('load',()=>setTimeout(()=>{
    const aboutSection=document.getElementById('about');
    if(!aboutSection)return;
    const headerOffset=(document.querySelector('.site-header')?.offsetHeight||0)+18;
    window.scrollTo({top:Math.max(0,aboutSection.getBoundingClientRect().top+window.scrollY-headerOffset),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  },minimumLoaderTime+100),{once:true});
}
// Accessible in-page switching between the three case-study details.
const caseTabs=[...document.querySelectorAll('.case-tab')];
const casePanels=[...document.querySelectorAll('.case-panel')];
function activateCase(caseNumber,focus=false){
  caseTabs.forEach(tab=>{
    const active=tab.dataset.case===String(caseNumber);
    tab.classList.toggle('is-active',active);
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
    if(active&&focus)tab.focus();
  });
  casePanels.forEach(panel=>{
    const active=panel.id===`case-panel-${caseNumber}`;
    panel.classList.toggle('is-active',active);
    panel.hidden=!active;
  });
}
caseTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateCase(tab.dataset.case));
  tab.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    let next=index;
    if(event.key==='ArrowLeft')next=(index-1+caseTabs.length)%caseTabs.length;
    if(event.key==='ArrowRight')next=(index+1)%caseTabs.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=caseTabs.length-1;
    activateCase(caseTabs[next].dataset.case,true);
  });
});
activateCase(1);

// Explore links reuse the existing accessible case-study tab switcher.
document.querySelectorAll('.case-explore-links a[data-explore-case]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    const caseNumber=link.dataset.exploreCase;
    activateCase(caseNumber);
    const panel=document.getElementById(`case-panel-${caseNumber}`);
    if(panel){
      const offset=(document.querySelector('.site-header')?.offsetHeight||0)+18;
      const top=panel.getBoundingClientRect().top+window.scrollY-offset;
      window.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }
  });
});

document.querySelectorAll('.technical-guide-link.is-placeholder').forEach(link=>link.addEventListener('click',event=>event.preventDefault()));


// About Me metrics: count up once when the cards first enter the viewport.
(() => {
  const metricsSection = document.querySelector('#about .about-metrics');
  if (!metricsSection) return;

  const values = [...metricsSection.querySelectorAll('.about-metric-value[data-count-target]')];
  if (!values.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasAnimated = false;

  const setFinalValues = () => {
    values.forEach(value => {
      value.textContent = `${value.dataset.countTarget}${value.dataset.countSuffix || ''}`;
    });
  };

  const startCounting = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    if (reduceMotion) {
      setFinalValues();
      return;
    }

    const duration = 1050;
    const stagger = 110;

    values.forEach((value, index) => {
      const target = Math.max(0, Number.parseInt(value.dataset.countTarget, 10) || 0);
      const suffix = value.dataset.countSuffix || '';
      const startTime = performance.now() + index * stagger;
      let lastNumber = -1;

      const update = now => {
        const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.min(target, Math.floor(eased * target));

        if (current !== lastNumber) {
          value.textContent = `${current}${suffix}`;
          lastNumber = current;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          value.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(update);
    });
  };

  if (!('IntersectionObserver' in window)) {
    startCounting();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      startCounting();
    }
  }, { threshold: 0.28 });

  observer.observe(metricsSection);
})();


// Career Evolution: scroll-linked progress line. The overlay uses the exact
// geometry of the existing track and smoothly follows scrolling in either direction.
(() => {
  const track = document.querySelector('#experience .career-evolution-track');
  if (!track) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.min(1, Math.max(0, value));
  let targetProgress = 0;
  let displayedProgress = 0;
  let animationFrame = 0;

  // Keep the first painted state fully hidden, including restored-scroll loads.
  track.style.setProperty('--career-line-progress', '0');

  const calculateProgress = () => {
    const scrollTop = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    if (scrollTop <= 1) return 0;

    const rect = track.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    // Begin only after the track has moved comfortably into view. A longer
    // travel range prevents the first wheel/touch movement from filling a
    // large part of the line, especially on short desktop viewports.
    const isMobile = window.matchMedia('(max-width: 800px)').matches;
    const startPoint = viewportHeight * 0.80;
    const endPoint = viewportHeight * (isMobile ? 0.18 : 0.22);

    // Map the line directly to the track's visible journey. This keeps the
    // animation proportional and guarantees 100% before the track exits.
    const startTop = startPoint;
    const endTop = endPoint - rect.height;
    const travel = Math.max(1, startTop - endTop);
    const rawProgress = clamp((startTop - rect.top) / travel);

    // Preserve the existing first-scroll range, then increase the remaining
    // progress so roughly four continued scroll movements carry the line past
    // the AI-Powered Systems marker and fully to the end. Apply the same
    // proportional mapping to the mobile vertical line.
    const initialRange = 0.16;
    const progressGain = isMobile ? 1.48 : 1.55;
    if (rawProgress <= initialRange) return rawProgress;
    return clamp(initialRange + (rawProgress - initialRange) * progressGain);
  };

  const render = () => {
    const difference = targetProgress - displayedProgress;

    if (reduceMotion.matches || Math.abs(difference) < 0.0005) {
      displayedProgress = targetProgress;
    } else {
      // Use gentle easing plus a per-frame cap. The cap is slightly lower on
      // mobile so the first touch-scroll cannot create a visible surge.
      const isMobile = window.matchMedia('(max-width: 800px)').matches;
      const easing = isMobile ? 0.11 : 0.125;
      const maxStep = isMobile ? 0.014 : 0.018;
      const easedStep = difference * easing;
      displayedProgress += Math.sign(easedStep) * Math.min(Math.abs(easedStep), maxStep);
    }

    if ((window.scrollY || document.documentElement.scrollTop || 0) <= 1) {
      displayedProgress = 0;
      targetProgress = 0;
    }

    track.style.setProperty('--career-line-progress', clamp(displayedProgress).toFixed(4));

    if (Math.abs(targetProgress - displayedProgress) >= 0.0005) {
      animationFrame = requestAnimationFrame(render);
    } else {
      animationFrame = 0;
    }
  };

  const syncToScroll = () => {
    targetProgress = calculateProgress();
    if (!animationFrame) animationFrame = requestAnimationFrame(render);
  };

  window.addEventListener('scroll', syncToScroll, { passive: true });
  window.addEventListener('resize', syncToScroll, { passive: true });
  window.addEventListener('pageshow', () => {
    displayedProgress = 0;
    targetProgress = 0;
    track.style.setProperty('--career-line-progress', '0');
    requestAnimationFrame(syncToScroll);
  });
  reduceMotion.addEventListener?.('change', syncToScroll);
})();

/* === id="experience-selector-script" === */
(() => {
  const cards = document.querySelector('#experience .experience-cards');
  if (!cards || cards.dataset.selectorReady === 'true') return;
  const originalCards = [...cards.querySelectorAll(':scope > .experience-card')];
  if (!originalCards.length) return;

  cards.dataset.selectorReady = 'true';
  cards.classList.add('experience-selector');
  const list = document.createElement('div');
  list.className = 'organization-list';
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Organizations');
  const panel = document.createElement('div');
  panel.className = 'contribution-panel';
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-live', 'polite');

  const items = originalCards.map((card, index) => {
    const company = card.querySelector('.experience-company');
    const contributions = card.querySelector('.experience-contributions');
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'organization-option';
    option.id = `organization-tab-${index}`;
    option.setAttribute('role', 'tab');
    option.setAttribute('aria-controls', 'organization-contribution-panel');
    option.style.setProperty('--company-accent', card.style.getPropertyValue('--company-accent'));
    option.style.setProperty('--company-soft', card.style.getPropertyValue('--company-soft'));
    const metaRows = [...company.querySelectorAll('.experience-meta')];
    const location = metaRows.length > 1 ? metaRows[metaRows.length - 1] : null;
    const locationBadge = location ? location.cloneNode(true) : null;
    if (location) location.remove();
    option.append(company);
    list.append(option);
    card.remove();
    return { option, contributions, locationBadge };
  });

  panel.id = 'organization-contribution-panel';
  cards.append(list, panel);

  const select = index => {
    const item = items[index];
    if (!item) return;
    items.forEach(({option}, itemIndex) => {
      const selected = itemIndex === index;
      option.setAttribute('aria-selected', String(selected));
      option.tabIndex = selected ? 0 : -1;
    });
    panel.style.setProperty('--company-accent', item.option.style.getPropertyValue('--company-accent'));
    panel.style.setProperty('--company-soft', item.option.style.getPropertyValue('--company-soft'));
    panel.setAttribute('aria-labelledby', item.option.id);
    // Mobile placement moves the badge inside contributions; remove it before reusing this panel.
    item.contributions.querySelectorAll('.contribution-location').forEach(badge => badge.remove());
    panel.replaceChildren(item.contributions);
    const contributionHeading = item.contributions.querySelector('.contribution-label');
    if (contributionHeading) {
      contributionHeading.classList.remove('contribution-heading-animate');
      void contributionHeading.offsetWidth;
      contributionHeading.classList.add('contribution-heading-animate');
    }
    if (item.locationBadge) {
      const location = document.createElement('div');
      location.className = 'contribution-location';
      location.append(item.locationBadge.cloneNode(true));
      panel.append(location);
      // On narrow screens, keep location directly below the contributions heading.
      if (window.matchMedia('(max-width:700px)').matches && contributionHeading) {
        contributionHeading.insertAdjacentElement('afterend', location);
      }
    }
  };

  items.forEach(({option}, index) => {
    option.addEventListener('click', () => select(index));
    option.addEventListener('keydown', event => {
      if (!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % items.length;
      else next = (index - 1 + items.length) % items.length;
      select(next);
      items[next].option.focus();
    });
  });

  select(0);
  const locationBreakpoint = window.matchMedia('(max-width:700px)');
  locationBreakpoint.addEventListener('change', () => {
    const location = panel.querySelector('.contribution-location');
    const heading = panel.querySelector('.contribution-label');
    if (!location || !heading) return;
    if (locationBreakpoint.matches) heading.insertAdjacentElement('afterend', location);
    else panel.append(location);
  });
})();

/* === id="experience-touch-preview-fix" === */
(()=>{
  const query='#experience .organization-option:not([aria-selected="true"])';
  let activeCard=null;
  let releaseTimer=0;
  const clearPreview=(immediate=false)=>{
    window.clearTimeout(releaseTimer);
    const card=activeCard;
    if(!card)return;
    const remove=()=>{card.classList.remove('is-touch-preview');if(activeCard===card)activeCard=null;};
    if(immediate)remove();else releaseTimer=window.setTimeout(remove,120);
  };
  document.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='touch')return;
    clearPreview(true);
    const card=event.target.closest(query);
    if(!card)return;
    activeCard=card;
    requestAnimationFrame(()=>card.classList.add('is-touch-preview'));
  },{passive:true});
  document.addEventListener('pointerup',()=>clearPreview(false),{passive:true});
  document.addEventListener('pointercancel',()=>clearPreview(false),{passive:true});
  window.addEventListener('blur',()=>clearPreview(true));
})();

/* === script-4 === */
(() => {
  const mobileQuery = window.matchMedia('(max-width: 800px)');
  const heroGrid = document.querySelector('.hero-grid');
  const heroCopy = document.querySelector('.hero-copy');
  const heroHeadline = heroCopy?.querySelector('.quote-showcase');
  const portrait = heroGrid?.querySelector('.hero-portrait-card');
  if (!heroGrid || !heroCopy || !heroHeadline || !portrait) return;

  const desktopAnchor = document.createComment('hero-portrait-desktop-position');
  heroGrid.insertBefore(desktopAnchor, portrait);

  const placePortrait = event => {
    if (event.matches) {
      heroHeadline.insertAdjacentElement('afterend', portrait);
    } else {
      desktopAnchor.parentNode?.insertBefore(portrait, desktopAnchor.nextSibling);
    }
  };

  placePortrait(mobileQuery);
  mobileQuery.addEventListener?.('change', placePortrait);
})();

/* === id="premium-scroll-cue-behavior" === */
(() => {
  const cue = document.querySelector('.premium-scroll-cue');
  const about = document.getElementById('about');
  if (!cue || !about) return;
  cue.addEventListener('click', event => {
    event.preventDefault();
    const header = document.querySelector('header');
    const offset = header ? header.getBoundingClientRect().height + 10 : 10;
    const top = Math.max(0, about.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#about');
  });
})();

/* === id="mobile-scroll-cue-touch-behavior" === */
(() => {
  const cue = document.querySelector('.premium-scroll-cue');
  if (!cue) return;
  let releaseTimer;
  const activate = event => {
    if (event.pointerType === 'mouse') return;
    clearTimeout(releaseTimer);
    cue.classList.add('is-touch-active');
  };
  const release = event => {
    if (event && event.pointerType === 'mouse') return;
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => cue.classList.remove('is-touch-active'), 420);
  };
  cue.addEventListener('pointerdown', activate, { passive: true });
  cue.addEventListener('pointerup', release, { passive: true });
  cue.addEventListener('pointercancel', release, { passive: true });
  cue.addEventListener('contextmenu', release);
})();

/* === script-7 === */
(function(){
  "use strict";
  var cards=Array.prototype.slice.call(document.querySelectorAll(".capability-cards .capability-flip-card"));
  if(!cards.length)return;

  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  var limits=[12,16,20];
  var current=cards.map(function(){return 0;});
  var target=current.slice();
  var frame=0;

  function clamp(value,min,max){return Math.min(max,Math.max(min,value));}

  function measure(){
    if(reduced.matches){
      cards.forEach(function(card,index){
        card.style.setProperty("--capability-parallax-y","0px");
      });
      current.fill(0);target.fill(0);
      return;
    }
    var viewport=window.innerHeight||document.documentElement.clientHeight;
    cards.forEach(function(card,index){
      var face=card.querySelector(".capability-card-front");
      if(!face)return;
      var rect=face.getBoundingClientRect();
      var center=rect.top+(rect.height/2);
      var range=(viewport/2)+(rect.height/2);
      var progress=clamp(((viewport/2)-center)/range,-1,1);
      target[index]=-progress*limits[index];
    });
  }

  function render(){
    frame=0;
    if(reduced.matches)return;
    var moving=false;
    cards.forEach(function(card,index){
      var delta=target[index]-current[index];
      if(Math.abs(delta)>0.03){
        current[index]+=delta*0.16;
        moving=true;
      }else{
        current[index]=target[index];
      }
      card.style.setProperty("--capability-parallax-y",current[index].toFixed(2)+"px");
    });
    if(moving)frame=requestAnimationFrame(render);
  }

  function update(){
    measure();
    if(!frame)frame=requestAnimationFrame(render);
  }

  window.addEventListener("scroll",update,{passive:true});
  window.addEventListener("resize",update,{passive:true});
  if(reduced.addEventListener)reduced.addEventListener("change",update);
  else if(reduced.addListener)reduced.addListener(update);
  update();
}());

/* === id="hero-portrait-parallax-script" === */
(function () {
  "use strict";

  var portrait = document.querySelector("#home .hero-portrait-image");
  if (!portrait) return;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var maxTravel = 24;
  var startScrollY = window.scrollY || window.pageYOffset || 0;
  var currentY = 24;
  var targetY = 24;
  var frameId = 0;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function render() {
    var difference = targetY - currentY;

    if (Math.abs(difference) < 0.02) {
      currentY = targetY;
      portrait.style.setProperty("--hero-portrait-parallax-y", currentY.toFixed(2) + "px");
      portrait.style.willChange = "auto";
      frameId = 0;
      return;
    }

    currentY += difference * 0.28;
    portrait.style.setProperty("--hero-portrait-parallax-y", currentY.toFixed(2) + "px");
    frameId = window.requestAnimationFrame(render);
  }

  function updateTarget() {
    if (reducedMotion.matches) {
      targetY = 0;
      currentY = 0;
      portrait.style.setProperty("--hero-portrait-parallax-y", "0px");
      portrait.style.willChange = "auto";
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      return;
    }

    var hero = document.getElementById("home");
    var heroHeight = hero ? Math.max(hero.offsetHeight, 1) : Math.max(window.innerHeight, 1);
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var progress = clamp((scrollY - startScrollY) / Math.max(heroHeight * 0.68, 1), 0, 1);

    /* Travel through the full +24px to -24px range while the hero is in view. */
    targetY = maxTravel - (progress * maxTravel * 2);
    portrait.style.willChange = "transform";
    if (!frameId) frameId = window.requestAnimationFrame(render);
  }

  window.addEventListener("scroll", updateTarget, { passive: true });
  window.addEventListener("resize", updateTarget, { passive: true });
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", updateTarget);
  } else if (reducedMotion.addListener) {
    reducedMotion.addListener(updateTarget);
  }

  updateTarget();
}());

/* === id="industry-image-only-touch-2026" === */
(() => {
  const photos = document.querySelectorAll('#about .journey-domain .journey-photo');
  const timers = new WeakMap();
  const clear = (photo) => {
    clearTimeout(timers.get(photo));
    photo.classList.remove('is-image-lifted');
  };
  const lift = (photo) => {
    photos.forEach(other => { if (other !== photo) clear(other); });
    clear(photo);
    photo.classList.add('is-image-lifted');
    timers.set(photo, setTimeout(() => clear(photo), 480));
  };
  document.querySelectorAll('#about .journey-domain').forEach(card => {
    card.removeAttribute('tabindex');
  });
  photos.forEach(photo => {
    photo.setAttribute('tabindex', '0');
    photo.setAttribute('role', 'button');
    const heading = photo.closest('.journey-domain')?.querySelector('h4');
    if (heading) photo.setAttribute('aria-label', 'Lift ' + heading.textContent.trim() + ' image');
    photo.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse') lift(photo);
    });
    photo.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        lift(photo);
      }
    });
    photo.addEventListener('pointercancel', () => clear(photo));
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('#about .journey-photo')) photos.forEach(clear);
  });
})();

/* === id="resume-pdf-renderer" === */
(() => {
  const PDFJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const resumeSection = document.getElementById('resume');
  const container = document.getElementById('resume-document');
  if (!resumeSection || !container) return;

  const pdfUrl = container.dataset.pdfUrl || './assets/Jahid_Iftikar_Resume.pdf';
  let pdfDoc = null;
  let loadPromise = null;
  let lastRenderWidth = 0;
  let resizeTimer = null;

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = PDFJS_CDN;
      script.async = true;
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js failed to initialize.'));
        }
      };
      script.onerror = () => reject(new Error('Failed to load PDF.js.'));
      document.head.appendChild(script);
    });
  }

  function showFallback(message) {
    container.innerHTML = `
      <div class="resume-status">
        <p>${message}</p>
        <a class="resume-btn resume-btn-primary" href="${pdfUrl}" target="_blank" rel="noopener noreferrer">Open Resume PDF</a>
      </div>
    `;
  }

  async function renderAllPages() {
    if (!pdfDoc) return;
    const rectWidth = container.getBoundingClientRect().width;
    const measuredWidth = Math.floor(rectWidth || container.clientWidth || Math.min(window.innerWidth - 24, 820));
    const displayWidth = Math.max(280, Math.min(measuredWidth, 820));
    if (Math.abs(displayWidth - lastRenderWidth) < 24 && container.querySelector('.resume-page-canvas')) {
      return;
    }
    lastRenderWidth = displayWidth;

    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2.25), 3);
    const fragment = document.createDocumentFragment();

    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const cssScale = displayWidth / baseViewport.width;
      const cssViewport = page.getViewport({ scale: cssScale });
      const renderViewport = page.getViewport({ scale: cssScale * dpr });

      const wrap = document.createElement('div');
      wrap.className = 'resume-page-wrap';

      const canvas = document.createElement('canvas');
      canvas.className = 'resume-page-canvas';
      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.aspectRatio = `${baseViewport.width} / ${baseViewport.height}`;
      canvas.setAttribute('aria-label', `Resume page ${pageNum} of ${pdfDoc.numPages}`);

      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;
      wrap.appendChild(canvas);

      // Preserve clickable links from the PDF cleanly over the canvas
      try {
        const annotations = await page.getAnnotations();
        const linkLayer = document.createElement('div');
        linkLayer.className = 'resume-link-layer';
        let hasLinks = false;

        annotations.forEach((ann) => {
          if (ann.subtype === 'Link' && ann.url && Array.isArray(ann.rect)) {
            const [x1, y1, x2, y2] = cssViewport.convertToViewportRectangle(ann.rect);
            const left = Math.min(x1, x2);
            const top = Math.min(y1, y2);
            const width = Math.abs(x2 - x1);
            const height = Math.abs(y2 - y1);

            const a = document.createElement('a');
            a.href = ann.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.setAttribute('aria-label', ann.url);
            a.style.left = `${(left / cssViewport.width) * 100}%`;
            a.style.top = `${(top / cssViewport.height) * 100}%`;
            a.style.width = `${(width / cssViewport.width) * 100}%`;
            a.style.height = `${(height / cssViewport.height) * 100}%`;
            linkLayer.appendChild(a);
            hasLinks = true;
          }
        });

        if (hasLinks) wrap.appendChild(linkLayer);
      } catch (_) {
        // Ignore annotation errors so rendering always succeeds
      }

      fragment.appendChild(wrap);
    }

    container.innerHTML = '';
    container.appendChild(fragment);
  }

  function ensureResumeRendered() {
    if (resumeSection.hidden || resumeSection.classList.contains('view-hidden')) return;

    if (pdfDoc) {
      renderAllPages();
      return;
    }

    if (loadPromise) return;

    loadPromise = loadPdfJs()
      .then((pdfjsLib) => {
        pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        return pdfjsLib.getDocument({
          url: pdfUrl,
          cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
          cMapPacked: true
        }).promise;
      })
      .then((doc) => {
        pdfDoc = doc;
        return renderAllPages();
      })
      .catch(() => {
        loadPromise = null;
        const localHint = window.location.protocol === 'file:'
          ? 'Inline preview requires a web server (such as GitHub Pages or VS Code Live Server). Use the button below to open the PDF directly.'
          : 'Unable to render inline preview. You can open or download the PDF directly below.';
        showFallback(localHint);
      });
  }

  // Trigger whenever the Resume section becomes visible
  const observer = new MutationObserver(() => {
    if (!resumeSection.hidden && !resumeSection.classList.contains('view-hidden')) {
      requestAnimationFrame(ensureResumeRendered);
    }
  });
  observer.observe(resumeSection, { attributes: true, attributeFilter: ['hidden', 'class'] });

  // Re-render crisply on viewport resize or mobile orientation change while Resume is active
  function scheduleResizeRender() {
    if (resumeSection.hidden || resumeSection.classList.contains('view-hidden') || !pdfDoc) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderAllPages(), 200);
  }
  window.addEventListener('resize', scheduleResizeRender, { passive: true });
  window.addEventListener('orientationchange', scheduleResizeRender, { passive: true });

  // Initial check (e.g., if loaded directly via #resume)
  if (!resumeSection.hidden && !resumeSection.classList.contains('view-hidden')) {
    requestAnimationFrame(ensureResumeRendered);
  }
})();

/* === v7: Silent background image preloader for all sections === */
window.addEventListener('load', () => {
  const assets = ['assets/images/capability-card-1-alt.webp', 'assets/images/capability-card-1-dark.webp', 'assets/images/capability-card-1-light.webp', 'assets/images/capability-card-2-alt.webp', 'assets/images/capability-card-2-dark.webp', 'assets/images/capability-card-2-light.webp', 'assets/images/capability-card-3-alt.webp', 'assets/images/capability-card-3-dark.webp', 'assets/images/capability-card-3-light.webp', 'assets/images/case-tab-1.webp', 'assets/images/case-tab-2.webp', 'assets/images/case-tab-3.webp', 'assets/images/hero-portrait.webp', 'assets/images/journey-domain-1.webp', 'assets/images/journey-domain-2.webp', 'assets/images/journey-domain-3.webp', 'assets/images/journey-domain-4.webp', 'assets/images/logo-amantya.png', 'assets/images/logo-landis-gyr.png'];
  const preloadAll = () => {
    assets.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(preloadAll, { timeout: 1500 });
  } else {
    setTimeout(preloadAll, 300);
  }
});


/* === v21: Interactive "Beyond the Work" expandable section === */
(function () {
  const trigger = document.querySelector('.beyond-work-trigger');
  const panel = document.getElementById('beyond-work-panel');
  if (!trigger || !panel) return;
  const cta = panel.querySelector('.beyond-work-cta');

  trigger.addEventListener('click', () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    trigger.setAttribute('aria-expanded', String(nextState));
    panel.classList.toggle('is-open', nextState);
    panel.setAttribute('aria-hidden', String(!nextState));
    if (cta) {
      cta.setAttribute('tabindex', nextState ? '0' : '-1');
    }
  });
})();
