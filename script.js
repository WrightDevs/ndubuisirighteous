window.addEventListener('scroll', reveal);

function reveal(){
    var reveals = document.querySelectorAll(".reveal");

    for(var i = 0; i < reveals.length; i++){

        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;

        if (revealtop < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
}

// JavaScript to hide the preloader after 7 seconds and reveal the body
window.addEventListener('load', function() {
    // Set a timeout for 7 seconds (7000 milliseconds)
    setTimeout(function() {
        document.body.classList.add('loaded');
    }, 5000);
});


const mySidenav = document.getElementById("SideBar")
const menu = document.getElementById("menu").onclick = function(){
    mySidenav.style.display = "block"
}
const closebtn = document.getElementById("closebtn").onclick = function(){
    mySidenav.style.display = "none"
}

const body = document.body;
const darkMode = document.getElementById("darkMode").onclick = function(){
    body.style.backgroundColor = '#121212'
    // body.style.color = 'hsl(0, 0%, 20%)'
}
const lightMode = document.getElementById("lightMode").onclick = function(){
    body.style.backgroundColor = 'white'   
}
