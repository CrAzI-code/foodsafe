let currentTab = "poison";

function switchTab(tab){

currentTab = tab;

document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
event.target.classList.add("active");

const titles = {
poison:"Poison Detection",
ingredients:"Ingredient Detection",
nutrition:"Nutritional Analysis",
health:"Health Advice"
};

document.getElementById("featureTitle").innerText = titles[tab];
}

function triggerUpload(){
document.getElementById("imageInput").click();
}

document.getElementById("imageInput").addEventListener("change", function(){
const file = this.files[0];
const preview = document.getElementById("preview");

if(file){
preview.src = URL.createObjectURL(file);
preview.style.display = "block";
}
});

function analyzeImage(){

document.getElementById("confidence").innerText = "Analyzing...";

setTimeout(()=>{

if(currentTab === "poison"){
document.getElementById("food").innerText = "Jollof Rice";
document.getElementById("status").innerText = "Safe";
document.getElementById("insight").innerText = "No visible contamination detected.";
}

if(currentTab === "ingredients"){
document.getElementById("food").innerText = "Rice, Chicken, Oil";
document.getElementById("status").innerText = "Contains oil";
document.getElementById("insight").innerText = "Possible allergens: oil traces.";
}

if(currentTab === "nutrition"){
document.getElementById("calories").innerText = "520 kcal";
document.getElementById("protein").innerText = "28g";
document.getElementById("insight").innerText = "High calorie meal.";
}

if(currentTab === "health"){
document.getElementById("status").innerText = "Moderate";
document.getElementById("insight").innerText = "Eat in moderation due to oil content.";
}

document.getElementById("confidence").innerText = "Confidence: 92%";

},2000);

}