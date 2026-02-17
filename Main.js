"use strict";

const inputEl=document.querySelector("#inp")
const suggestionEl=document.querySelector(".suggestion")

const items=[
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Angular",
    "Vue",
    "Node.js",
    "Express",
    "MongoDB",
    "FireBase",
    "Bootstrap",
    "TailWind CSS",
    "Python",
    "Django",
    "Flask"
]

let activeIndex=-1
let debounceTimer;

function debounce(callback,delay){
    clearTimeout(debounceTimer)
    debounceTimer=setTimeout(callback,delay)
}

inputEl.addEventListener("input",()=>{
    debounce(showSuggestions,200)
})

function showSuggestions(){
    const value=inputEl.value.toLowerCase();
    suggestionEl.innerHTML=""
    activeIndex=-1;

    if(!value) return

    const filtered=items.filter(item=>
        item.toLocaleLowerCase().includes(value)
    )

    filtered.forEach(filter=>{
        const li=document.createElement("li")
        li.innerHTML=HighlightMatch(filter,value)

        li.addEventListener("click",()=>{
            inputEl.value=filter
            suggestionEl.innerHTML=""
        })

        suggestionEl.appendChild(li)
    })
}

function HighlightMatch(text,value){
    const regex=new RegExp(`(${value})`,"gi")
    return text.replace(regex,`<span class="highlight">$1</span>`)
}

inputEl.addEventListener("keydown",e=>{
    const listItems=document.querySelectorAll(".suggestion li")


    if(e.key==="ArrowDown"){
        activeIndex++;
        if(activeIndex>=listItems.length) activeIndex=0
    }

    if(e.key==="ArrowUp"){
        activeIndex--;
        if(activeIndex<0) activeIndex=listItems.length-1
    }

    if(e.key==="Enter" && activeIndex>-1){
        inputEl.value=listItems[activeIndex].innerText;
        suggestionEl.innerHTML=""
        return
    }

    listItems.forEach(item=>
        item.classList.remove("active"))
        if(listItems[activeIndex]){
            listItems[activeIndex].classList.add("active")
        }
})

document.addEventListener("click",e=>{
    if(!e.target.closest(".inp")){
        suggestionEl.innerHTML=""
    }
})