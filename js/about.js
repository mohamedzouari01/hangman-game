let header=document.querySelectorAll(".acc-header");
header.forEach(e => {
    e.addEventListener('click',event=>{
        e.querySelector("i").classList.toggle('active');
        const bodyItem=e.nextElementSibling;
        if(e.querySelector("i").classList.contains("active")){
            bodyItem.style.maxHeight=bodyItem.scrollHeight+"px";
        }else{
            bodyItem.style.maxHeight=0;
        }
    })
});