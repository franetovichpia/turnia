export const meetingTypes=["Consulta inicial","Página web","Sistema de gestión","Otro proyecto"] as const;
export const getSlots=()=>Array.from({length:18},(_,i)=>{const m=540+i*30;return `${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`});
export function isWeekday(date:string){const day=new Date(`${date}T12:00:00-03:00`).getDay();return day>=1&&day<=5}
export function argentinaNow(){const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());const value=Object.fromEntries(parts.map(p=>[p.type,p.value]));return{date:`${value.year}-${value.month}-${value.day}`,time:`${value.hour}:${value.minute}`}}
