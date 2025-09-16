function addition(){
   let one=document.getElementById("first-number").value;
   let two=document.getElementById("second-number").value;
   let output=Number(one)+Number(two);
   document.getElementById("output").innerHTML=String(output);

   // I had to find a way to use the CSS to change the color to red if it is negative- after searching, I saw you can make
   // statements like this
   if (output < 0) {
      document.getElementById("output").classList.add("negative");
   } else {
      document.getElementById("output").classList.remove("negative");
   }
}
function subtraction() {
   let one=document.getElementById("first-number").value;
   let two=document.getElementById("second-number").value;
   let output=Number(one)-Number(two);
   document.getElementById("output").innerHTML=String(output);

   // I had to find a way to use the CSS to change the color to red if it is negative- after searching, I saw you can make
   // statements like this
   if (output < 0) {
      document.getElementById("output").classList.add("negative");
   } else {
      document.getElementById("output").classList.remove("negative");
   }
}
function multiplication() {
   let one=document.getElementById("first-number").value;
   let two=document.getElementById("second-number").value;
   let output=Number(one)*Number(two);
   document.getElementById("output").innerHTML=String(output);

   // I had to find a way to use the CSS to change the color to red if it is negative- after searching, I saw you can make
   // statements like this
   if (output < 0) {
      document.getElementById("output").classList.add("negative");
   } else {
      document.getElementById("output").classList.remove("negative");
   }
}
function division() {
   let one=document.getElementById("first-number").value;
   let two=document.getElementById("second-number").value;
   let output=Number(one)/Number(two);
   document.getElementById("output").innerHTML=String(output);

   // I had to find a way to use the CSS to change the color to red if it is negative- after searching, I saw you can make
   // statements like this
   if (output < 0) {
      document.getElementById("output").classList.add("negative");
   } else {
      document.getElementById("output").classList.remove("negative");
   }
}
function power() {
   let one=document.getElementById("first-number").value;
   let two=document.getElementById("second-number").value;
   let output =1;

   for(let i=0; i<two; i++){
      output = one*output;
   }
   document.getElementById("output").innerHTML=String(output);

   // I had to find a way to use the CSS to change the color to red if it is negative- after searching, I saw you can make
   // statements like this
   if (output < 0) {
      document.getElementById("output").classList.add("negative");
   } else {
      document.getElementById("output").classList.remove("negative");
   }
}

function clearCalc() {
   document.getElementById("first-number").value="";
   document.getElementById("second-number").value="";
   document.getElementById("output").innerHTML="";
}