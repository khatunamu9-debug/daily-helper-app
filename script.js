// ট্যাব পরিবর্তন
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tab,.panel').forEach(el=>el.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(btn.dataset.panel).classList.add('active');
}));

// সাধারণ ক্যালকুলেটর
let expression='';
const exprEl=document.getElementById('calc-expression');
const resultEl=document.getElementById('calc-result');
document.querySelectorAll('.key').forEach(btn=>btn.addEventListener('click',()=>{
  const action=btn.dataset.action, value=btn.dataset.value;
  if(action==='clear'){expression='';resultEl.textContent='0';exprEl.textContent='হিসাব শুরু করুন';return;}
  if(action==='delete'){expression=expression.slice(0,-1);exprEl.textContent=expression||'হিসাব শুরু করুন';return;}
  if(action==='equals'){
    try{
      if(!expression || !/^[0-9+*/%.()\- ]+$/.test(expression)) throw Error();
      const answer=Function('"use strict";return ('+expression+')')();
      if(!Number.isFinite(answer)) throw Error();
      resultEl.textContent=Number(answer.toFixed(8)).toString();
      exprEl.textContent=expression+' ='; expression=String(answer);
    }catch{resultEl.textContent='ভুল হিসাব';}
    return;
  }
  expression+=value;exprEl.textContent=expression;resultEl.textContent=expression;
}));

// নোটপ্যাড: নোট এই ব্রাউজারের localStorage-এ সেভ হয়
const titleInput=document.getElementById('note-title');
const bodyInput=document.getElementById('note-body');
const notesList=document.getElementById('notes-list');
const noteCount=document.getElementById('note-count');
let notes=[];try{notes=JSON.parse(localStorage.getItem('daily-helper-notes')||'[]')}catch{notes=[]}
function saveNotes(){localStorage.setItem('daily-helper-notes',JSON.stringify(notes));}
function renderNotes(){
  noteCount.textContent=notes.length;notesList.innerHTML='';
  if(!notes.length){notesList.innerHTML='<p class="empty">এখনও কোনো নোট সেভ করা হয়নি।</p>';return;}
  notes.forEach((note,index)=>{
    const item=document.createElement('article');item.className='note-item';
    const heading=document.createElement('strong');heading.textContent=note.title||'শিরোনামহীন নোট';
    const body=document.createElement('p');body.textContent=note.body;
    const actions=document.createElement('div');actions.className='note-actions';
    const del=document.createElement('button');del.className='delete-note';del.textContent='মুছে ফেলুন';
    del.addEventListener('click',()=>{notes.splice(index,1);saveNotes();renderNotes();});
    actions.append(del);item.append(heading,body,actions);notesList.append(item);
  });
}
document.getElementById('save-note').addEventListener('click',()=>{
  if(!bodyInput.value.trim()){document.getElementById('note-status').textContent='আগে নোটের কিছু লেখা লিখুন।';return;}
  notes.unshift({title:titleInput.value.trim(),body:bodyInput.value.trim()});
  saveNotes();renderNotes();titleInput.value='';bodyInput.value='';
  document.getElementById('note-status').textContent='নোট সেভ হয়েছে!';
});
renderNotes();

// ইউনিট কনভার্টার
const definitions={
 length:{units:{'মিটার':1,'কিলোমিটার':1000,'সেন্টিমিটার':0.01,'মিলিমিটার':0.001,'ফুট':0.3048,'ইঞ্চি':0.0254}},
 weight:{units:{'কিলোগ্রাম':1,'গ্রাম':0.001,'মিলিগ্রাম':0.000001,'পাউন্ড':0.45359237}},
 temperature:{units:{'সেলসিয়াস':'C','ফারেনহাইট':'F','কেলভিন':'K'}}
};
const typeEl=document.getElementById('convert-type');
const fromEl=document.getElementById('from-unit');
const toEl=document.getElementById('to-unit');
const valueEl=document.getElementById('from-value');
function fillUnits(){
  const units=Object.keys(definitions[typeEl.value].units);
  fromEl.innerHTML='';toEl.innerHTML='';
  units.forEach(u=>{fromEl.add(new Option(u,u));toEl.add(new Option(u,u));});
  if(units.length>1)toEl.selectedIndex=1;convert();
}
function convertTemperature(v,from,to){
  const c=from==='সেলসিয়াস'?v:from==='ফারেনহাইট'?(v-32)*5/9:v-273.15;
  return to==='সেলসিয়াস'?c:to==='ফারেনহাইট'?c*9/5+32:c+273.15;
}
function convert(){
  const type=typeEl.value,from=fromEl.value,to=toEl.value,v=Number(valueEl.value);
  if(valueEl.value===''||!Number.isFinite(v)){document.getElementById('convert-result').textContent='সঠিক সংখ্যা লিখুন';return;}
  const answer=type==='temperature'?convertTemperature(v,from,to):v*definitions[type].units[from]/definitions[type].units[to];
  document.getElementById('convert-result').textContent=Number(answer.toFixed(6)).toString()+' '+to;
}
typeEl.addEventListener('change',fillUnits);
[fromEl,toEl,valueEl].forEach(el=>el.addEventListener('input',convert));
[fromEl,toEl].forEach(el=>el.addEventListener('change',convert));
fillUnits();
