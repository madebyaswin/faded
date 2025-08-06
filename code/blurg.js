function toggle() {
    document.getElementById('menu').classList.toggle('show')
}
function openModal() {
    document.getElementById("ol").style.display = "flex";
}

function closeModel() {
    document.getElementById('ol').style.display = "none";
}
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled')
    }
    else {
        navbar.classList.add('scrolled')
    }
})
function toggleMenu() {
    document.getElementById('menu').classList.toggle('show');
}
function closenav() {
    document.getElementById('menu').classList.toggle = "remove";
}
function revelonscroll(){
    const sections=document.querySelectorAll(".box2");
    

    sections.forEach(section =>{
        const windowHeight=window.innerHeight;
        const revealTop=section.getBoundingClientRect().top;
        const revealPoint=150;

        if(revealTop<windowHeight-revealPoint){
            section.classList.add("active");
        }else{
            section.classList.remove("active");
        }
    });

}
window.addEventListener("scroll",revelonscroll);
revelonscroll();
function reonscroll(){
    const sections1=document.querySelectorAll(".box1");
    

    sections1.forEach(section =>{
        const windowHeight=window.innerHeight;
        const revealTop=section.getBoundingClientRect().top;
        const revealPoint=150;

        if(revealTop<windowHeight-revealPoint){
            section.classList.add("active");
        }else{
            section.classList.remove("active");
        }
    });

}
window.addEventListener("scroll",reonscroll);
reonscroll();

//     function revealOnScroll() {
//   const sections = document.querySelectorAll('.section');

//   sections.forEach(section => {
//     const windowHeight = window.innerHeight;
//     const revealTop = section.getBoundingClientRect().top;
//     const revealPoint = 150;

//     if (revealTop < windowHeight - revealPoint) {
//       section.classList.add('active');
//     } else {
//       section.classList.remove('active');
//     }
//   });
// }

// window.addEventListener('scroll', revealOnScroll);
// revealOnScroll(); 