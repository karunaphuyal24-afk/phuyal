function setActiveLink(){
let page = window.location.pathname.split("/").pop();
if(page === "") page = "index.html";

document.querySelectorAll(".nav-links a").forEach(link=>{
if(link.getAttribute("href") === page){
link.classList.add("active");
}
});
}

function handleContact(event){
event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name && email && message){
document.getElementById("contactForm").reset();
document.getElementById("successMsg").style.display="block";

setTimeout(()=>{
document.getElementById("successMsg").style.display="none";
},3000);
}
}

window.onload = setActiveLink;