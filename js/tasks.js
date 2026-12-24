import {isDateKey} from './dates.js';
export const STATUS=Object.freeze({PENDING:'pending',COMPLETED:'completed',ROLLED_OVER:'rolled_over'});
export function initialState(){return {schemaVersion:1,revision:0,settings:{completedRetentionDays:7,theme:'dark',language:'zh-TW'},tasks:[]};}
export function createTask(text,scheduledDate,sortOrder=0,{id=globalThis.crypto.randomUUID(),now=new Date()}={}){
 if(typeof text!=='string'||!text.trim()||!isDateKey(scheduledDate)||!Number.isInteger(sortOrder)||sortOrder<0)throw new TypeError('Invalid task');
 const stamp=now.toISOString();return {id,text:text.trim(),scheduledDate,createdAt:stamp,updatedAt:stamp,status:STATUS.PENDING,completedAt:null,rolledOverAt:null,rolledOverToDate:null,rolledOverToId:null,sourceTaskId:null,sourceDate:null,sortOrder,rolloverCount:0};
}
export function tasksForDate(tasks,date){return tasks.filter(t=>t.scheduledDate===date).sort((a,b)=>a.sortOrder-b.sortOrder||a.id.localeCompare(b.id));}
export function progressFor(tasks){const total=tasks.length,completed=tasks.filter(t=>t.status===STATUS.COMPLETED).length;return {total,completed,percent:total?completed/total*100:0};}
