const API="https://fedskillstest.coalitiontechnologies.workers.dev";

const AUTH="Basic "+btoa("coalition:skills-test");

const images=[
{small:"assets/Layer 8.png",large:"assets/Layer 8@2x.png"},
{small:"assets/Layer 1.png",large:"assets/Layer 1@2x.png"},
{small:"assets/Layer 3.png",large:"assets/Layer 3@2x.png"},
{small:"assets/Layer 2.png",large:"assets/Layer 2@2x.png"},
{small:"assets/Layer 6.png",large:"assets/Layer 6@2x.png"},
{small:"assets/Layer 12.png",large:"assets/Layer 12@2x.png"},
{small:"assets/Layer 10.png",large:"assets/Layer 10@2x.png"},
{small:"assets/Layer 9.png",large:"assets/Layer 9@2x.png"},
{small:"assets/Layer 4.png",large:"assets/Layer 4@2x.png"},
{small:"assets/Layer 5.png",large:"assets/Layer 5@2x.png"},
];

let chart;
let patients=[];

async function loadPatients(){

const res=await fetch(API,{
headers:{Authorization:AUTH}
});

patients=await res.json();

renderPatients();

const jessica=patients.find(p=>p.name==="Jessica Taylor");

const index=patients.indexOf(jessica);

loadPatient(jessica,index);

}

function renderPatients(){

const list=document.getElementById("patientList");

patients.forEach((p,i)=>{

const li=document.createElement("li");

li.innerHTML=`
<img src="${images[i%10].small}" class="patient-img">
<div>
<b>${p.name}</b>
<p>${p.gender}, ${p.age}</p>
</div>
`;

li.onclick=()=>loadPatient(p,i);

list.appendChild(li);

});

}

function loadPatient(p,index){

updateProfile(p,index);
updateVitals(p);
updateDiagnostics(p);
updateLabs(p);
updateChart(p);

}

function updateProfile(p,index){

profileImg.src=images[index%5].large;

name.innerText=p.name;
dob.innerText=p.date_of_birth;
gender.innerText=p.gender;
phone.innerText=p.phone_number;
emergency.innerText=p.emergency_contact;
insurance.innerText=p.insurance_type;

}

function updateVitals(p){

const latest=p.diagnosis_history.slice(-1)[0];

resp.innerText=latest.respiratory_rate.value+" bpm";
respLevel.innerText=latest.respiratory_rate.level;

temp.innerText=latest.temperature.value+" °F";
tempLevel.innerText=latest.temperature.level;

heart.innerText=latest.heart_rate.value+" bpm";
heartLevel.innerText=latest.heart_rate.level;

}

function updateDiagnostics(p){

diagnosticTable.innerHTML="";

p.diagnostic_list.forEach(d=>{

diagnosticTable.innerHTML+=`
<tr>
<td>${d.name}</td>
<td>${d.description}</td>
<td>${d.status}</td>
</tr>
`;

});

}

function updateLabs(p){

labResults.innerHTML="";

p.lab_results.forEach(l=>{

labResults.innerHTML+=`
<li>
${l}
<img src="assets/download.svg">
</li>
`;

});

}

function updateChart(p){

const labels=p.diagnosis_history.map(d=>d.month);

const systolic=p.diagnosis_history.map(d=>d.blood_pressure.systolic.value);

const diastolic=p.diagnosis_history.map(d=>d.blood_pressure.diastolic.value);

if(chart) chart.destroy();

chart=new Chart(document.getElementById("bpChart"),{

type:"line",

data:{

labels,

datasets:[

{
label:"Systolic",
data:systolic,
borderColor:"#E66FD2",
tension:.4
},

{
label:"Diastolic",
data:diastolic,
borderColor:"#8E8CF6",
tension:.4
}

]

}

});

}

loadPatients();