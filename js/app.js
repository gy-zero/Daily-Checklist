import {threeDays} from './dates.js';
import {initialState,tasksForDate,progressFor} from './tasks.js';
const state=initialState();
const root=document.querySelector('#days');
const labels=['今日快速記事','昨日快速記事','前日快速記事'];
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
let shownDate='';
function render(){const dates=threeDays();shownDate=dates[0];root.replaceChildren();dates.forEach((date,i)=>{const section=element('section','day');const title=element('h2','',`${labels[i]}｜${date.slice(5).replace('-','/')}`);title.id=`day-${i}`;section.setAttribute('aria-labelledby',title.id);section.append(title);const panel=element('div','panel');const tasks=tasksForDate(state.tasks,date);const p=progressFor(tasks);const label=element('div','progress-label');label.append(element('span','','任務完成進度'),element('span','',`${p.completed}/${p.total}`));const bar=element('progress');bar.max=100;bar.value=p.percent;bar.setAttribute('aria-label',`${labels[i]}任務完成進度`);panel.append(label,bar);if(!tasks.length)panel.append(element('p','empty','尚無事項'));for(const task of tasks){const row=element('div',`task ${task.status}`);row.append(element('span','',task.text));if(task.status==='rolled_over')row.append(element('small','','已順延'));panel.append(row);}section.append(panel);root.append(section);});}
function checkDate(){if(threeDays()[0]!==shownDate)render();}
render();window.addEventListener('focus',checkDate);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDate();});setInterval(checkDate,30000);
