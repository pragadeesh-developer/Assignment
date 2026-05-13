const imges=document.querySelectorAll(".carousel img")

let index=0;

document.getElementById("next").onclick=()=>{
    imges[index].classList.remove("active");
    index=(index+1)% imges.length;
    imges[index].classList.add("active")
};
document.getElementById("prev").onclick=()=>{
    imges[index].classList.remove("active");
    index=(index-1 + imges.length) % imges.length;;
    imges[index].classList.add("active")
}