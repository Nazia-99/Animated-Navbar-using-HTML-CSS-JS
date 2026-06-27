const links = document.querySelectorAll("li");
const svgs = document.querySelectorAll("svg");
const border = document.querySelector(".border-effect");

links.forEach(link => {

    link.addEventListener("click",()=>{

        links.forEach(item=>item.classList.remove("active"));
        svgs.forEach(icon=>icon.classList.remove("active-fill"));

        link.classList.add("active");
        link.querySelector("svg").classList.add("active-fill");

        border.style.left =
            link.offsetLeft + (link.offsetWidth - border.offsetWidth)/2 + "px";

    });

});

window.addEventListener("load",()=>{
    document.querySelector(".active").click();
});