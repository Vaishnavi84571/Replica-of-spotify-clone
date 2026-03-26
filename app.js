const music = new Audio ('audio/1.mp3');
//music.play();

const songs = [
    {
        id: 1,
        songName: `On My Way <br> 
        <div class="subtittle">Alan Walker</div>`,
        poster: "alan walker.jpg"
    },
    {
        id: 2,
        songName: `Alone <br> 
        <div class="subtittle">Awa Max</div>`,
        poster: "ava max.jpg"
    },
    {
        id: 3,
        songName: `Dandelions <br> 
        <div class="subtittle">Ruthb.r</div>`,
        poster: "Ruthb.jpg"
    },
    {
        id: 4,
        songName: `Perfect <br> 
        <div class="subtittle">Edsheeral</div>`,
        poster: "divide.jpg"
    },
    {
        id: 5,
        songName: `Wavin'flag <br> 
        <div class="subtittle">Knaan</div>`,
        poster: "knaan.jpg"
    },
    {
        id: 6,
        songName: `Brown Munde <br> 
        <div class="subtittle">AP Dhillonr</div>`,
        poster: "brown .jpg"
    },
    {
        id: 7,
        songName: `Dreamers <br> 
        <div class="subtittle">Jaung Kookr</div>`,
        poster: "dreamer.jpg"
    },
    {
        id: 8,
        songName: `Hanuman Chalisa <br> 
        <div class="subtittle">Gulshan Kumar</div>`,
        poster: "hanuman chalisa.jpg"
    },
    {
        id: 9,
        songName: `Soulmate <br> 
        <div class="subtittle">Arjit singh</div>`,
        poster: "s.jpg"
    },
    {
        id: 10,
        songName: `Tum Kya Mile <br> 
        <div class="subtittle">Shreya Ghoshal</div>`,
        poster: "tum.jpeg"
    },
    {
        id: 11,
        songName: `Sajni <br> 
        <div class="subtittle">Alrjit Singhr</div>`,
        poster: "sajni.jpeg"
    },
    {
        id: 12,
        songName: `Paniyon Sa <br> 
        <div class="subtittle">Tulshi Kumar</div>`,
        poster: "pan.jpeg"
    },
    {
        id: 13,
        songName: `Dekha Tenu <br> 
        <div class="subtittle">Mohammad Faiz</div>`,
        poster: "dekhha.jpeg"
    },
    {
        id: 14,
        songName: `Tu Hi Yaar Mera <br> 
        <div class="subtittle">Arjit Singh</div>`,
        poster: "tu.jpeg"
    },
    {
        id: 15,
        songName: ` Tum Se<br> 
        <div class="subtittle">Sachin-Jigar</div>`,
        poster: "tum se.jpeg"
    },
    {
        id: 16,
        songName: ` Thunder<br> 
        <div class="subtittle">Imagin Dragonsr</div>`,
        poster: "thunder.jpeg"
    },
    {
        id: 17,
        songName: ` Tainu Khabar Nahi<br> 
        <div class="subtittle">Sachin-Jigar</div>`,
        poster: "khaber.jpeg"
    },
    {
        id: 18,
        songName: `Pehle Bhi Me<br> 
        <div class="subtittle">Vishal Mishrar</div>`,
        poster: "animal.jpeg"
    },


]


Array.from(document.getElementsByClassName('songItem')).forEach((e, i)=>{
     e.getElementsByTagName('img')[0].src = songs[i].poster;
     e.getElementsByTagName('h5')[0].innerHTML = songs[i].songName;
});

let masterPlay = document.getElementById('masterPlay');
let wave = document.getElementById('wave');


masterPlay.addEventListener('click', ()=>{
    if (music .paused || music.currentTime <=0) {
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');

     } else {
        music.pause();
        wave.classList.remove('active1');
        masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
     }
})


let index=0;
let poster_master_play=document.getElementById('poster_master_play');

Array.from(document.getElementsByClassName('playlistplay')).forEach((e)=>{
    e.addEventListener('click', (el)=> {
        index = el.target.id;
        //console.log(index);
        music.src = `audio/${index}.mp3`;
        poster_master_play.src =`img/${index}.mp3`
        music.play();
    
    })

})











let pop_song_left=document.getElementById('pop_song_left');
let pop_song_right=document.getElementById('pop_song_right');
let pop_song =document.getElementsByClassName('pop_song')[0];


pop_song_right.addEventListener('click',()=>{
    pop_song.scrollLeft +=330;
})

pop_song_left.addEventListener('click',()=>{
    pop_song.scrollLeft -=330;
})

let pop_art_left=document.getElementById('pop_art_left');
let pop_art_right=document.getElementById('pop_art_right');
let Artists_bx =document.getElementsByClassName('Artists_bx ')[0];


pop_art_right.addEventListener('click',()=>{
    Artists_bx.scrollLeft +=330;
})

pop_art_left.addEventListener('click',()=>{
    Artists_bx.scrollLeft -=330;
})


