let gallery=document.querySelector(".gallery");
let back=document.querySelector(".fa-circle-left")
let next=document.querySelector(".fa-circle-right")

gallery.addEventListener("wheel",(e)=>{
    e.preventDefault()
     gallery.style.scrollBehavior="auto"
    gallery.scrollLeft+=e.deltaY
})

next.addEventListener("click",()=>{
    gallery.style.scrollBehavior="smooth"
   gallery.scrollLeft +=400
    
})
back.addEventListener("click",()=>{
     gallery.style.scrollBehavior="smooth"
  gallery.scrollLeft -=400
})