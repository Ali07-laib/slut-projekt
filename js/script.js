let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart(){
let cartBox=document.getElementById("cart");
if(cartBox){
cartBox.innerText="Kundvagn: "+cart.length+" varor";
}
}

function addToCart(product){
cart.push(product);
localStorage.setItem("cart",JSON.stringify(cart));
updateCart();
alert(product+" har lagts till i kundvagnen!");
}

function removeFromCart(){
if(cart.length>0){
let removed=cart.pop();
localStorage.setItem("cart",JSON.stringify(cart));
updateCart();
alert(removed+" togs bort från kundvagnen");
}else{
alert("Kundvagnen är tom!");
}
}

function filterProducts(category){
let products=document.querySelectorAll(".product");
products.forEach(product=>{
if(category==="all"){
product.style.display="block";
}else if(product.dataset.category===category){
product.style.display="block";
}else{
product.style.display="none";
}
});
}

function searchProducts(){
let input=document.getElementById("searchInput").value.toLowerCase();
let products=document.querySelectorAll(".product");
products.forEach(product=>{
let text=product.innerText.toLowerCase();
if(text.includes(input)){
product.style.display="block";
}else{
product.style.display="none";
}
});
}

function toggleText(button){
let moreText=button.previousElementSibling;
if(moreText.style.display==="block"){
moreText.style.display="none";
button.innerText="Läs mer";
}else{
moreText.style.display="block";
button.innerText="Visa mindre";
}
}

function toggleFAQ(button){
let answer=button.nextElementSibling;
if(answer.style.display==="block"){
answer.style.display="none";
}else{
answer.style.display="block";
}
}

window.onload=function(){
updateCart();
};