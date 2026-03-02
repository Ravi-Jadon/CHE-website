function toggleDark(){
    document.body.classList.toggle("dark-mode");
}

function scrollToSection(){
    document.getElementById("about").scrollIntoView();
}

let count=0;
let target=1.2;
let counter=document.getElementById("counter");

let interval=setInterval(()=>{
    if(count>=target){
        clearInterval(interval);
    } else{
        count+=0.05;
        counter.innerText=count.toFixed(2);
    }
},100);

function validateForm(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let message=document.getElementById("message").value;

    if(name=="" || email=="" || message==""){
        alert("Please fill all fields!");
        return false;
    }

    alert("Thank you for joining!");
    return true;
}

// Scroll Animation
window.addEventListener("scroll", function(){
    let elements=document.querySelectorAll(".fade-in");
    elements.forEach(el=>{
        let position=el.getBoundingClientRect().top;
        let screenPosition=window.innerHeight/1.2;
        if(position < screenPosition){
            el.classList.add("active");
        }
    });
});