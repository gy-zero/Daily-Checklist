export function localDate(date = new Date()) {
  const y = String(date.getFullYear()).padStart(4,'0');
  return `${y}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function shiftDate(key, offset) {
  if (!isDateKey(key) || !Number.isInteger(offset)) throw new TypeError('Invalid date or offset');
  const [y,m,d]=key.split('-').map(Number);
  const date=new Date(0); date.setUTCFullYear(y,m-1,d+offset);
  return date.toISOString().slice(0,10);
}
export function isDateKey(key) {
  if(typeof key!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const date=new Date(`${key}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10)===key;
}
export function threeDays(now=new Date()) {const today=localDate(now);return [today,shiftDate(today,-1),shiftDate(today,-2)];}
