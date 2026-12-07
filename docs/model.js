export const levels = ['Absent','Individual / ad hoc','Site standard','Enterprise deployed','Embedded & sustained'];
export const digitalLevels = ['Absent/Paper','Digital Paper','Digital across multiple systems','Single site wide depository','Several site wide systems','Single enterprise wide system'];
export const scaleFor = pillar => pillar === 'digital' ? digitalLevels : levels;
export const pillars = [
 {id:'methods',name:'Operating infrastructure',short:'Methods',description:'Move standard work and improvement methods from the classroom into everyday execution.',owner:'Operations leader',items:[
 ['standard','Standard work at the point of execution','Current standards are accessible, used and revised with operators.','Select one critical process; co-create standard work with operators and verify it at the point of use.','Percentage of sampled jobs following current standard work'],
 ['solving','Structured problem-solving','Recurring issues trigger a shared method, evidence and verified countermeasures.','Define a common problem-solving method, recurrence trigger and countermeasure effectiveness review.','Percentage of recurring issues with verified countermeasures'],
 ['audits','Layered process audits','Leaders routinely verify process adherence and close the resulting actions.','Create a layered audit schedule with named owners and a closed-loop action log.','Audit completion and overdue corrective actions'],
 ['visual','Visual management','Teams can see standards, abnormalities, owners and actions where work happens.','Install a visual board for standards, abnormalities and named actions; review it at each shift.','Percentage of abnormalities assigned an owner within one shift']
 ]},
 {id:'governance',name:'Self-sustaining governance',short:'Governance',description:'Make accountability, escalation and discipline review part of the management rhythm.',owner:'Site leader',items:[
 ['cadence','Daily accountability cadence','Tier meetings connect shift-level issues to enterprise decisions.','Launch a daily tier meeting with a fixed agenda, action owners and follow-up.','Tier meeting completion and action closure on time'],
 ['escalation','Escalation tied to problem-solving','Clear triggers, time limits and decision rights prevent issues from stalling.','Publish escalation thresholds, response times and decision owners; connect recurring escalations to problem-solving.','Percentage of escalations resolved within agreed response time'],
 ['kpi','Leading and lagging KPI governance','Each outcome measure has actionable process indicators and a review owner.','Pair each key outcome with a leading process measure; define data source, owner and review frequency.','Percentage of priority outcomes with reviewed leading indicators'],
 ['rhythm','Leadership operating rhythm','Leader standard work includes process confirmation and discipline reviews.','Add process confirmation, coaching and discipline review to leader standard work and monthly governance.','Leader standard work completion and review action closure']
 ]},
 {id:'capability',name:'Capability that scales',short:'Capability',description:'Create shared methods, internal coaches and repeatable transfer across sites.',owner:'Enterprise OpEx leader',items:[
 ['language','Shared methods and standards','Practitioners and line leaders use a consistent methods language.','Publish a common methods playbook and calibrate leaders on observable standards.','Percentage of assessed leaders demonstrating the common method'],
 ['coaches','Internal coaching capacity','Practitioners can coach others through real operating problems.','Assign internal coaches and pair them with line leaders on live problems; observe coaching quality.','Active qualified coaches and observed coaching sessions'],
 ['replicate','Site-to-site replication','Mature sites develop adjacent sites using a repeatable transfer approach.','Pair a mature site with a developing site; transfer one proven practice with adoption and effectiveness checks.','Percentage of transferred practices sustained after 90 days'],
 ['succession','Resilience through leader transitions','Methods and ownership survive sponsor changes and workforce turnover.','Create role-based ownership, onboarding and backup coverage; test a leader handover.','Percentage of critical routines with trained backup owners']
 ]},
 {id:'digital',name:'Durable digital execution',short:'Digital',description:'Encode proven methods in the systems people already use to perform work.',owner:'Operations systems leader',items:[
 ['workflow','Methods encoded in workflows','Digital workflows prompt required checks, decisions and escalation.','Map one proven operating routine into an existing workflow with required checks and escalation.','Percentage of critical workflow steps completed with required checks'],
 ['sop','SOPs connected to MES / ERP','Work instructions are version controlled and linked to actual transactions.','Link approved, version-controlled instructions to the relevant MES or ERP task; verify point-of-use access.','Percentage of sampled transactions using the current instruction'],
 ['tracking','Automated leading-indicator tracking','Process signals are timely, trusted and reviewed by accountable owners.','Automate one governed leading indicator; validate source quality and assign an exception owner.','Data freshness and percentage of indicator exceptions actioned'],
 ['variation','Variation controlled at execution','Digital checks prevent or flag departures and retain evidence of resolution.','Add a validation or interlock to one critical step, with an approved exception and resolution trail.','Percentage of critical deviations prevented or resolved with evidence']
 ]}
];
export const allItems = pillars.flatMap(p=>p.items.map(i=>({id:i[0],title:i[1],description:i[2],action:i[3],metric:i[4],pillar:p.id,owner:p.owner})));
export function assess(answers,target=3){
 if(!Number.isInteger(target)||target<1||target>4) throw Error('Invalid target');
 const complete=allItems.every(i=>Number.isInteger(answers[i.id])&&answers[i.id]>=0&&answers[i.id]<scaleFor(i.pillar).length);
 if(!complete) throw Error('Complete all 16 ratings before generating a plan.');
 const scores=pillars.map(p=>{const mean=p.items.reduce((sum,i)=>sum+answers[i[0]],0)/4;return {...p,mean,score:Math.round(mean/(scaleFor(p.id).length-1)*100),gap:Math.max(0,target-mean)};});
 const score=Math.round(scores.reduce((s,p)=>s+p.mean/(scaleFor(p.id).length-1)*100,0)/4);
 const actions=allItems.filter(i=>answers[i.id]<target).map(i=>({...i,current:answers[i.id],gap:target-answers[i.id]})).sort((a,b)=>b.gap-a.gap||allItems.indexOf(allItems.find(i=>i.id===a.id))-allItems.indexOf(allItems.find(i=>i.id===b.id)));
 return {score,scores,actions,stage:score<25?'Individual effort':score<50?'Local foundations':score<75?'Repeatable execution':score<100?'Enterprise discipline':'Embedded & sustained',weakest:[...scores].sort((a,b)=>a.score-b.score)[0],target};
}
