import {labels,projects,experience,education} from './content.js?v=20261202-contact';

let language='zh';
try { language=localStorage.getItem('peng-language')==='en'?'en':'zh'; } catch {}
const requested=new URLSearchParams(location.search).get('lang');
if (requested==='en'||requested==='zh') language=requested;
let filter='all';
const dialog=document.querySelector('#project-dialog');
const contactDialog=document.querySelector('#contact-dialog');
const contactTrigger=document.querySelector('#email-contact');
const contactEmail=document.querySelector('#contact-email');
const contactFeedback=document.querySelector('#contact-feedback');
let focusedProject=null;

function visual(project) {
  if (project.visual==='bci'||project.visual==='files') return `<img src="assets/${project.visual}.webp" alt="" width="1200" height="800" loading="lazy">`;
  if (project.visual==='openclass') return '<div class="course-orbit" aria-hidden="true"><span class="course-book">o<span>c</span></span><span class="orbit-label orbit-label-one">Learn</span><span class="orbit-label orbit-label-two">Create</span><span class="orbit-line"></span></div>';
  if (project.visual==='braintraining') return '<div class="brain-tiles" aria-hidden="true"><span>●</span><span>＋</span><span>◒</span><span>◈</span></div>';
  if (project.visual==='magicbox') return '<div class="magic-object" aria-hidden="true"><span>多</span><i></i><i></i><i></i></div>';
  return '<div class="face-object" aria-hidden="true"><span class="face-silhouette"></span><i></i><i></i><i></i><i></i></div>';
}

function renderProjects() {
  const selected=projects.filter(p=>filter==='all'||p.categories.includes(filter));
  document.querySelector('#projects').innerHTML=selected.map(project=>{
    const p=project[language];
    return `<article class="project-card project-${project.visual}"><button type="button" class="project-open" data-project="${project.id}" aria-label="${p.title} · ${labels[language].projectDetails}"><div class="project-visual">${visual(project)}<span class="project-status">${labels[language][project.status]}</span></div><div class="project-copy"><div class="project-title-row"><h3>${p.title}</h3><span class="project-plus" aria-hidden="true">+</span></div><p class="project-subtitle">${p.subtitle}</p><p class="project-description">${p.description}</p><div class="tags">${project.tags.slice(0,3).map(tag=>`<span>${tag}</span>`).join('')}</div></div></button></article>`;
  }).join('');
  document.querySelector('#project-count').textContent=`${selected.length} ${labels[language].resultCount}`;
}

function renderExperience() {
 document.querySelector('#timeline').innerHTML=experience.map(job=>{
  const j=job[language];
  return `<article class="timeline-row"><div class="timeline-date">${j.date||job.date}</div><div class="timeline-job"><h3>${j.company}</h3><p class="job-title">${j.title}</p></div><p class="timeline-description">${j.body}</p></article>`;
 }).join('');
 const e=education[language];
 document.querySelector('#education').innerHTML=`<span class="section-label">${labels[language].educationLabel}</span><h3>${e.school}</h3><p>${e.degree}</p><span>${education.date}</span>`;
}

function setLanguage(value) {
 language=value;
 document.documentElement.lang=language==='zh'?'zh-CN':'en';
 document.title=language==='zh'?'黄鹏 Peng Huang · 软件开发者':'Peng Huang · Software Developer';
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=labels[language][el.dataset.i18n];});
 const toggle=document.querySelector('#language-toggle');
 toggle.textContent=language==='zh'?'EN':'中文';
 toggle.setAttribute('aria-label',language==='zh'?'Switch to English':'切换为中文');
 document.querySelector('#dialog-close').setAttribute('aria-label',labels[language].close);
 document.querySelector('#contact-dialog-close').setAttribute('aria-label',labels[language].closeContact);
 contactFeedback.textContent='';
 document.querySelectorAll('.resume-link').forEach(a=>{a.href=`resume.html?lang=${language}`;});
 document.querySelector('.filters').setAttribute('aria-label',language==='zh'?'按项目类别筛选':'Filter projects by category');
 try { localStorage.setItem('peng-language',language); } catch {}
 renderProjects();renderExperience();
}

document.querySelector('#language-toggle').addEventListener('click',()=>setLanguage(language==='zh'?'en':'zh'));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 filter=button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 renderProjects();
}));

document.querySelector('#projects').addEventListener('click',event=>{
 const button=event.target.closest('[data-project]');
 if(!button)return;
 const project=projects.find(p=>p.id===button.dataset.project);
 const p=project[language];
 focusedProject=button;
 document.querySelector('#dialog-content').innerHTML=`<div class="dialog-visual project-${project.visual}">${visual(project)}</div><div class="dialog-body"><span class="section-label">${labels[language][project.status]}</span><h2 id="dialog-title">${p.title}</h2><p class="dialog-description">${p.description}</p><h3>${labels[language].role}</h3><p>${p.role}</p><ul>${p.details.map(d=>`<li>${d}</li>`).join('')}</ul><div class="tags">${project.tags.map(t=>`<span>${t}</span>`).join('')}</div>${project.href?`<a class="button button-primary store-button" href="${project.href}" target="_blank" rel="noopener noreferrer">${labels[language].storeLink}</a>`:''}</div>`;
 dialog.showModal();
 document.body.classList.add('dialog-open');
 document.querySelector('#dialog-close').focus();
});
document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
 if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}
});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');focusedProject?.focus();});

contactTrigger.addEventListener('click',()=>{
 contactFeedback.textContent='';
 contactDialog.showModal();
 document.body.classList.add('dialog-open');
 document.querySelector('#copy-email').focus();
});
document.querySelector('#copy-email').addEventListener('click',async()=>{
 try{
  if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
  await navigator.clipboard.writeText(contactEmail.value);
  contactFeedback.textContent=labels[language].mailCopied;
 }catch{
  contactEmail.focus();
  contactEmail.select();
  contactEmail.setSelectionRange(0,contactEmail.value.length);
  contactFeedback.textContent=labels[language].mailSelected;
 }
});
document.querySelector('#contact-dialog-close').addEventListener('click',()=>contactDialog.close());
contactDialog.addEventListener('click',event=>{
 if(event.target===contactDialog){const r=contactDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)contactDialog.close();}
});
contactDialog.addEventListener('close',()=>{
 if(!dialog.open)document.body.classList.remove('dialog-open');
 contactTrigger.focus();
});

document.querySelector('#year').textContent=String(new Date().getFullYear());
setLanguage(language);
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('will-reveal');observer.observe(el);});
}
