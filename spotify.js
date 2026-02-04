let audio = new Audio("audio1.mp3");

let masterClass = document.querySelector("#masterclass");
let gif = document.querySelector("#gif");
let progress= document.querySelector("#rangee");
let songlist = Array.from(document.querySelectorAll(".songlist"));

let songs = [
    {songname:"prem ratan" ,filepath:"audio1.mp3", coverpage : "img1.jpg"},
    {songname:"aashique-banaya" ,filepath:"audio2.mp3", coverpage : "img2.jpeg"},
    {songname:"janam-janam" ,filepath:"audio3.mp3", coverpage : "img3.jpeg"},
    {songname:"Dagabaaz re" ,filepath:"audio4.mp3", coverpage : "img4.jpeg"},
    {songname:"Kaise hua" ,filepath:"audio5.mp3", coverpage : "img5.jpg"}
]


songlist.forEach((element,i)=>{
    element.querySelector(".img").src = songs[i].coverpage;
    element.querySelector(".span").innerText = songs[i].songname;
    // element.getElementsbyClassName('').src = songs[i].coverpage;
})


masterClass.addEventListener("click",()=>{
if(audio.paused || audio.currentTime == 0){
    audio.play();
    masterClass.classList.remove('fa-play');
    masterClass.classList.add('fa-pause');
}
else{
    audio.pause();
    masterClass.classList.remove('fa-pause');
    masterClass.classList.add('fa-play');
}
})



audio.addEventListener("timeupdate",()=>{
console.log('hello');
let hello = parseInt((audio.currentTime/audio.duration)*100);
console.log(hello,"%");
progress.value = hello;
})

progress.addEventListener("change",()=>{
    audio.currentTime = progress.value*audio.duration/100;
})

let mk = Array.from(document.querySelectorAll(".gaana")); 
mk.forEach((element)=>{
    element.addEventListener("click",()=>{
        if(element.classList.contains("fa-play")){
        element.classList.add("fa-pause");
     element.classList.remove("fa-play");
     
     
     let index = parseInt(element.id);
        audio.src = `audio${index}.mp3`;
        audio.currentTime="0";
        audio.play();

        masterClass.classList.remove('fa-play');
        masterClass.classList.add('fa-pause');

        document.querySelector("#h1").innerText = `${songs[index-1].songname}`; 
        currentindex = index; 
        
        }
        else{
        element.classList.remove("fa-pause");
        element.classList.add("fa-play");
         audio.pause();
        masterClass.classList.remove('fa-pause');
    masterClass.classList.add('fa-play');
        }
    })
})

let next = document.querySelector("#next");

next.addEventListener("click",()=>{
    if(currentindex>=5){
        currentindex = 0 ;
    }
    else{
        currentindex += 1;
    }


    // let currentSongIcon = document.querySelector(`.gaana[id="#${currentindex }"]`);
    // currentSongIcon.classList.remove('fa-play');
    // currentSongIcon.classList.add('fa-pause');

         document.querySelector("#h1").innerText= songs[currentindex - 1].songname;
        audio.src = `audio${currentindex}.mp3`;
        audio.currentTime="0";
        audio.play();
masterClass.classList.remove('fa-play');
masterClass.classList.add('fa-pause');

       
})  


let previous = document.querySelector("#previous");

previous.addEventListener("click",()=>{
    if(currentindex<=1){
        currentindex = 5 ;
    }
    else{
        currentindex -= 1;
    }

        
         document.querySelector("#h1").innerText= songs[currentindex - 1].songname;
        audio.src = `audio${currentindex}.mp3`;
        audio.currentTime="0";
        audio.play();
masterClass.classList.remove('fa-play');
masterClass.classList.add('fa-pause');

       
})  