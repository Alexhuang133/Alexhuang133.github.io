import {labels,projects,experience,education} from './content.js';
let lang='zh';
try {lang=localStorage.getItem('peng-language')==='en'?'en':'zh';} catch {}
const requested=new URLSearchParams(location.search).get('lang');
if(requested==='en'||requested==='zh')lang=requested;
function render(){
 const t=labels[lang];
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 document.title=`Peng Huang · ${t.resumeTitle}`;
 document.querySelector('#resume-home').textContent=t.home;
 document.querySelector('#resume-home').href=`index.html?lang=${lang}`;
 document.querySelector('#resume-print').textContent=t.print;
 document.querySelector('#resume-language').textContent=lang==='zh'?'EN':'中文';
 document.querySelector('#resume-language').setAttribute('aria-label',lang==='zh'?'Switch to English':'切换为中文');
 const e=education[lang];
 document.querySelector('#resume-content').innerHTML=`<header class="resume-header"><h1>${lang==='zh'?'黄鹏 / Peng Huang':'Peng Huang / 黄鹏'}</h1><p>${t.professional}</p><p><a href="mailto:512896706@qq.com">512896706@qq.com</a> · <a href="https://github.com/Alexhuang133">github.com/Alexhuang133</a></p></header><section class="resume-section"><h2>${lang==='zh'?'个人简介':'Profile'}</h2><p>${t.aboutLead} ${t.aboutBody}</p><p class="resume-skills">${t.skills}: ArkTS · ArkUI · Electron · React Native · Capacitor · LLM API · SSE · Godot · ${lang==='zh'?'计算机网络与云计算':'Networks & cloud computing'}</p></section><section class="resume-section"><h2>${lang==='zh'?'工作经历':'Experience'}</h2>${experience.map(job=>{const j=job[lang];return `<article class="resume-job"><h3>${j.company} · ${j.title}</h3><p class="resume-date">${j.date||job.date}</p><p>${j.body}</p></article>`;}).join('')}</section><section class="resume-section"><h2>${t.selectedWork}</h2>${projects.map(project=>{const p=project[lang];return `<article class="resume-project"><h3>${p.title} · ${t[project.status]}</h3><p>${p.description} ${p.role}</p>${project.href?`<a href="${project.href}">${project.href.replace('&hl=en','')}</a>`:''}</article>`;}).join('')}</section><section class="resume-section"><h2>${t.educationLabel}</h2><article class="resume-job"><h3>${e.school}</h3><p class="resume-date">${education.date}</p><p>${e.degree}</p></article></section><p class="resume-footer">${lang==='zh'?'个人作品集':'Portfolio'}: https://alexhuang133.github.io/</p>`;
 try{localStorage.setItem('peng-language',lang);}catch{}
}
document.querySelector('#resume-language').addEventListener('click',()=>{lang=lang==='zh'?'en':'zh';render();});
document.querySelector('#resume-print').addEventListener('click',()=>window.print());
render();
