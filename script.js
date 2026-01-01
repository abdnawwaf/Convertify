// Theme toggle
const themeCheckbox = document.getElementById("themeCheckbox");
themeCheckbox.addEventListener("change",()=>{
  if(themeCheckbox.checked){
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
});

// Reload page on header click
const logoHeader = document.getElementById("logoHeader");
logoHeader.addEventListener("click", ()=>location.reload());

// Temperature converter
const tempInput=document.getElementById("tempInput");
const tempFrom=document.getElementById("tempFrom");
const tempTo=document.getElementById("tempTo");
const tempResult=document.getElementById("tempResult");
function convertTemp(){const v=parseFloat(tempInput.value);if(isNaN(v)) return tempResult.textContent=""; let c=tempFrom.value==="c"?v:tempFrom.value==="f"?(v-32)*5/9:v-273.15; let r=tempTo.value==="c"?c:tempTo.value==="f"?c*9/5+32:c+273.15; tempResult.textContent=r.toFixed(2);}
[tempInput,tempFrom,tempTo].forEach(e=>e.addEventListener("input",convertTemp));

// Length converter
const lenInput=document.getElementById("lenInput");
const lenFrom=document.getElementById("lenFrom");
const lenTo=document.getElementById("lenTo");
const lenResult=document.getElementById("lenResult");
const lenMap={m:1,km:1000,cm:0.01,ft:0.3048,in:0.0254};
function convertLen(){const v=parseFloat(lenInput.value);if(isNaN(v)) return lenResult.textContent=""; lenResult.textContent=(v*lenMap[lenFrom.value]/lenMap[lenTo.value]).toFixed(3);}
[lenInput,lenFrom,lenTo].forEach(e=>e.addEventListener("input",convertLen));

// Weight converter
const wtInput=document.getElementById("wtInput");
const wtFrom=document.getElementById("wtFrom");
const wtTo=document.getElementById("wtTo");
const wtResult=document.getElementById("wtResult");
const wtMap={kg:1,g:0.001,lb:0.453592};
function convertWt(){const v=parseFloat(wtInput.value);if(isNaN(v)) return wtResult.textContent=""; wtResult.textContent=(v*wtMap[wtFrom.value]/wtMap[wtTo.value]).toFixed(3);}
[wtInput,wtFrom,wtTo].forEach(e=>e.addEventListener("input",convertWt));
