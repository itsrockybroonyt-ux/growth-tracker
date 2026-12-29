const KEY="growth-tracker-local-v1";
const today=()=>new Date().toLocaleDateString("en-CA");
const blank=()=>({date:today(),foods:[],water:0,mood:"Not logged",habits:[],sleep:"",tummy:"No discomfort",when:"Not applicable",notes:"",groups:[]});
let db=JSON.parse(localStorage.getItem(KEY)||"{}");
function day(){if(!db[today()])db[today()]=blank();return db[today()]}
function save(){localStorage.setItem(KEY,JSON.stringify(db));render()}
const groups=["Fruit","Vegetables","Grains","Protein foods","Dairy or alternatives"];
const habits=["Eat regular meals","Enjoy a snack","Drink water","Get some fresh air","Take time to relax","Get enough sleep"];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const d=day();
 document.getElementById("mealCount").textContent=d.foods.length;
 document.getElementById("waterCount").textContent=d.water;
 document.getElementById("habitCount").textContent=d.habits.length;
 document.getElementById("waterBig").textContent=d.water;
 document.getElementById("waterFill").style.width=Math.min(d.water*12.5,100)+"%";
 document.getElementById("moodValue").textContent=d.mood;
 document.querySelectorAll("#moodChoices button").forEach(b=>b.classList.toggle("selected",b.textContent===d.mood));
 const foodHTML=d.foods.length?d.foods.map((f,i)=>`<div class="entry"><div class="row"><div><strong>${esc(f.type)} · ${esc(f.name)}</strong><span>${esc(f.time)}</span></div><button class="danger" data-remove="${i}" aria-label="Remove entry">Remove</button></div></div>`).join(""):'<div class="empty">Nothing logged yet.</div>';
 document.getElementById("foodEntries").innerHTML=foodHTML;
 document.getElementById("todayMeals").innerHTML=d.foods.length?d.foods.slice(-4).map(f=>`<div class="entry"><strong>${esc(f.type)}</strong><span>${esc(f.name)}</span></div>`).join(""):'<div class="empty">No food entries yet. Add one in Food.</div>';
 document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{d.foods.splice(Number(b.dataset.remove),1);save()});
 document.getElementById("foodGroups").innerHTML=groups.map(g=>`<label class="check"><input type="checkbox" data-group="${esc(g)}" ${d.groups.includes(g)?"checked":""}> ${esc(g)}</label>`).join("");
 document.querySelectorAll("[data-group]").forEach(c=>c.onchange=()=>{d.groups=c.checked?[...new Set([...d.groups,c.dataset.group])]:d.groups.filter(x=>x!==c.dataset.group);localStorage.setItem(KEY,JSON.stringify(db))});
 document.getElementById("habitList").innerHTML=habits.map(h=>`<label class="check"><input type="checkbox" data-habit="${esc(h)}" ${d.habits.includes(h)?"checked":""}> ${esc(h)}</label>`).join("");
 document.querySelectorAll("[data-habit]").forEach(c=>c.onchange=()=>{d.habits=c.checked?[...d.habits,c.dataset.habit]:d.habits.filter(x=>x!==c.dataset.habit);save()});
 document.getElementById("sleep").value=d.sleep;
 document.getElementById("tummy").value=d.tummy;
 document.getElementById("when").value=d.when;
 document.getElementById("notes").value=d.notes;
 document.getElementById("summary").innerHTML=`<div class="row"><span>Food entries</span><strong>${d.foods.length}</strong></div><div class="row"><span>Water cups</span><strong>${d.water}</strong></div><div class="row"><span>Habits checked</span><strong>${d.habits.length}</strong></div><div class="row"><span>Sleep</span><strong>${esc(d.sleep||"Not logged")}</strong></div><div class="row"><span>Mood</span><strong>${esc(d.mood)}</strong></div><div class="row"><span>Tummy</span><strong>${esc(d.tummy)}</strong></div>`;
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===b.dataset.page));});
document.getElementById("addFood").onclick=()=>{const name=document.getElementById("foodName").value.trim();if(!name)return;day().foods.push({type:document.getElementById("mealType").value,name,time:new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})});document.getElementById("foodName").value="";save()};
document.getElementById("plusWater").onclick=()=>{day().water++;save()};
document.getElementById("minusWater").onclick=()=>{day().water=Math.max(0,day().water-1);save()};
document.querySelectorAll("#moodChoices button").forEach(b=>b.onclick=()=>{day().mood=b.textContent;save()});
document.getElementById("saveCheckin").onclick=()=>{const d=day();d.sleep=document.getElementById("sleep").value;d.tummy=document.getElementById("tummy").value;d.when=document.getElementById("when").value;d.notes=document.getElementById("notes").value;localStorage.setItem(KEY,JSON.stringify(db));document.getElementById("savedMsg").textContent="Check-in saved on this device.";render()};
document.getElementById("exportData").onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="growth-tracker-journal.json";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("clearData").onclick=()=>{if(confirm("Delete all Growth Tracker entries saved in this browser?")){db={};save()}};

let selectedMealPhoto = null;
const mealPhotoInput = document.getElementById("mealPhoto");
const photoPreview = document.getElementById("photoPreview");
if (mealPhotoInput) {
  mealPhotoInput.addEventListener("change", () => {
    const file = mealPhotoInput.files && mealPhotoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      document.getElementById("photoMessage").textContent = "Please choose an image file.";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      mealPhotoInput.value = "";
      selectedMealPhoto = null;
      photoPreview.style.display = "none";
      document.getElementById("photoMessage").textContent = "That image is over 8 MB. Choose a smaller photo.";
      return;
    }
    selectedMealPhoto = file;
    photoPreview.src = URL.createObjectURL(file);
    photoPreview.style.display = "block";
    document.getElementById("photoMessage").textContent = "Photo preview ready. It stays on this screen and is not uploaded.";
  });
}
document.getElementById("savePhotoMeal").onclick = () => {
  const description = document.getElementById("photoDescription").value.trim();
  if (!selectedMealPhoto && !description) {
    document.getElementById("photoMessage").textContent = "Choose a photo or write a short description first.";
    return;
  }
  const label = description || "Meal photo added (description not provided)";
  day().foods.push({
    type: "Photo note",
    name: label,
    time: new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})
  });
  document.getElementById("photoDescription").value = "";
  mealPhotoInput.value = "";
  selectedMealPhoto = null;
  photoPreview.removeAttribute("src");
  photoPreview.style.display = "none";
  document.getElementById("photoMessage").textContent = "Your meal note was added to this device's food diary. The image itself was not saved.";
  save();
};


// Offline food helper: simple keyword-based guidance; no AI, network calls, or account.
const foodHelperButton = document.getElementById("foodHelperButton");
if (foodHelperButton) {
  foodHelperButton.addEventListener("click", () => {
    const field = document.getElementById("foodHelperInput");
    const result = document.getElementById("foodHelperResult");
    const food = (field.value || "").trim().toLowerCase();
    if (!food) {
      result.textContent = "Type a food first, like eggs, yogurt, rice, or an apple.";
      return;
    }
    const groups = [];
    if (/apple|banana|orange|grape|berry|berries|pear|peach|fruit/.test(food)) groups.push("fruit");
    if (/lettuce|spinach|broccoli|carrot|corn|pea|peas|vegetable|veggie|tomato|potato/.test(food)) groups.push("vegetable");
    if (/bread|toast|rice|pasta|oat|cereal|tortilla|noodle|cracker/.test(food)) groups.push("grain or starchy food");
    if (/egg|chicken|turkey|beef|fish|tuna|bean|beans|lentil|tofu/.test(food)) groups.push("protein food");
    if (/milk|yogurt|cheese|dairy/.test(food)) groups.push("dairy or dairy alternative");
    if (/avocado|olive|oil|nut|nuts|seed|seeds/.test(food)) groups.push("food containing unsaturated fats");
    let note = groups.length
      ? "This may include: " + groups.join(", ") + "."
      : "I can't confidently sort that food from its name alone.";
    result.textContent = note + " Foods can fit more than one group. For a fuller picture, describe the ingredients and how it was prepared. This is general information, not a medical or dietary plan.";
  });
}

render();