import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
export function evaluate(script,rubric,registry){
 const errors=[];const isText=x=>typeof x==="string"&&x.trim().length>0;
 if(!script||typeof script!=="object")return {decision:"invalid",errors:["script required"]};
 if(!isText(script.title))errors.push("title required");
 if(!Array.isArray(script.categories)||!script.categories.length||script.categories.some(c=>!rubric.categories.includes(c)))errors.push("valid categories required");
 if(script.voiceover!==false)errors.push("voiceover must be false");
 if(!Number.isFinite(script.duration)||script.duration<=0)errors.push("positive duration required");
 let end=0;
 if(!Array.isArray(script.scenes)||!script.scenes.length)errors.push("scene timeline required");
 else for(const scene of script.scenes){if(!scene||!Number.isFinite(scene.start)||!Number.isFinite(scene.end)||Math.abs(scene.start-end)>0.0001||scene.end<=scene.start||!isText(scene.visual)){errors.push("scene gap, overlap or missing visual");break;}end=scene.end;}
 if(Math.abs(end-script.duration)>0.0001)errors.push("timeline must end at duration");
 const ids=new Set(registry.techniques.map(t=>t.id));
 if(!Array.isArray(script.technique_review)||script.technique_review.length!==ids.size||new Set(script.technique_review.map(t=>t?.id)).size!==ids.size||script.technique_review.some(t=>!ids.has(t?.id)||!["apply","skip"].includes(t?.decision)||!isText(t?.reason)))errors.push("review every technique exactly once");
 let total=0;
 for(const [key,weight] of Object.entries(rubric.weights)){const s=script.scores?.[key];if(!s||!Number.isInteger(s.value)||s.value<0||s.value>10||!isText(s.evidence))errors.push("invalid score/evidence: "+key);else total+=s.value*weight/10;}
 const gates=rubric.gates.map(key=>({key,...script.gates?.[key]}));
 if(gates.some(g=>!["pass","pending","fail"].includes(g.status)||!isText(g.evidence)))errors.push("all gates require status and evidence");
 if(errors.length)return {decision:"invalid",errors};
 const score=Math.round(total*10)/10;
 return {score,decision:gates.some(g=>g.status!=="pass")?"blocked":score>=90?"priority_prototype":score>=rubric.minimum?"eligible_prototype":score>=75?"optimize":score>=60?"revise":"reject",gates:gates.filter(g=>g.status!=="pass").map(g=>g.key),note:"Heuristic, not viral probability; gate evidence is reviewer-supplied."};
}
export const rubric=JSON.parse(fs.readFileSync(new URL('../database/rubric.json',import.meta.url)));
export const registry=JSON.parse(fs.readFileSync(new URL('../database/techniques.json',import.meta.url)));
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){const result=evaluate(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),rubric,registry);console.log(JSON.stringify(result,null,2));if(result.decision==='invalid')process.exitCode=1;}
