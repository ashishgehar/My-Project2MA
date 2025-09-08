console.log('lets write JavaScript');
let currentSong = new Audio();
let songs;
let currentfolder;
// function to convert seconds to minutes:seconds to display on the playbar
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    } else {
        // Calculate minutes and remaining seconds
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        // Format as MM:SS
        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    }
}


async function getSongs(folder) {
    currentfolder = folder;
    let a = await fetch(`/${folder}/`)
    // OR
    // let a = await fetch(`http://127.0.0.1:3000/${currentfolder}/`)
    let response = await a.text();
    // console.log(response);
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")

    // console.log(as);
    // Array.from(as).forEach( (e) =>
    //     {
    //     console.log(e)
    //   } )

    songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }

        // for m4a files⬇
        if (element.href.endsWith(".m4a")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }

        // or can use else if as shown below

        // else if(element.href.endsWith(".m4a")) {
        //     songs.push(element.href.split(`/${folder}/`)[1])
        // }
    }

    // Show all the songs in the playlist
        
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]// selecting the first unordered list in the songList div of library div in the left div
    songUL.innerHTML = " " // clearing the innerHTML of the unordered list (ul) element so that every time when user clicks on the card which triggers the event -- Load the playlist whenever card is clicked(see below ⬇) there is fresh insertion or addition of songs that belongs to the specific playlist folder
    for (const song of songs) {               // extracting the name of the song from the href of  the song
        songUL.innerHTML = songUL.innerHTML +
            ` <li> 
                        <img class = "invert " src="music.svg" alt="">

                        <div class="info">
                        <div>${song.replaceAll("%20", " ")}</div>
                        </div>

                        <div class="playnow">
                        <span>Play Now</span>
                        <img class = "invert" src="play.svg" alt="">
                        </div>   

                        </li> `;
    }

    //Attach an event listener to each song to play the song when a user click on the name of the song listed in the songList section of the left div

    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })

    });
      
    return songs
}

// console.log(getSongs());

// OR

// below function plays all the songs when they are clicked i.e on clicking multiple songs on the song list all of them start to play
// const playMusic = (track) =>{
//     let audio = new Audio("/songs/" + track)
//     audio.play()
// }

// thus we use this modification by creating a global audio variable currentSong (see top) and then using the below function
const playMusic = (track, pause = false) => {
    currentSong.src = `/${currentfolder}/` + track
    if (!pause) {
        currentSong.play()
        play.src = "pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"
}


async function displayAlbums() {
    let a = await fetch(`http://127.0.0.1:3000/songs/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")


    // neeche wale .forEach function ke wajah se hamara jo (// Load the playlist whenever card is clicked) wala event hai wo listen nahi ho paa rha tha aur card pe click karne pe playlist nahi load ho rhi thin


    // Array.from(anchors).forEach(async e=>{
    //     // console.log(e.href);
    //     if(e.href.includes("/songs")){
    //         let folder = e.href.split("/").slice(-2)[0];// aquiring the name of the folder and storing it in a variable named folder
    //         // Get the metadata of the folder
    //         let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)// upar jo folder variable mein folder ka naam aquire kiya hai use yahan daal diya aur phir us folder ke andar ki jo info.json file hai usko fetch karke variable a mein daal diya
    //         let response = await a.json();// ab yahan parse kar diya .json mein aur store kara diya response variable mein
    //         console.log(response);// Output will be object 
    //         let cardContainer = document.querySelector(".cardContainer")// cardContainer namak variable mein hamne cardContainer element ko le liya phir neeche uski html mein cards add kar diye jiske h2 mein response.title aur p mein response.description jo ki response namak variable se prapt hua hai after parsing the a with a.json, also image ki src mein cover.jpg jo image stored hai cs ya ncs folder mein uska link de diya hai
    //         cardContainer.innerHTML = cardContainer.innerHTML + `<div data-folder = "cs" class="card">
    //                     <div class="play">
    //                         <svg data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 24 24"
    //                             class="Svg-sc-ytk21e-0 bneLcE" width="25px" height="25px">
    //                             <path
    //                                 d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z">
    //                             </path>
    //                         </svg>
    //                     </div>
    //                     <img src="/songs/${folder}/cover.jpg" alt="">
    //                     <h2>${response.title}</h2>
    //                     <p>${response.description}</p>

    //                 </div>`
    //     }

    // })

    // isiliye conventional for loop use kiya hai ⬇

    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++){
        const e = array[index];
        // console.log(e.href);
        if (e.href.includes("/songs")) 
            {
            let folder = e.href.split("/").slice(-2)[0];// aquiring the name of the folder and storing it in a variable named folder
            // Get the metadata of the folder
            let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)// upar jo folder variable mein folder ka naam aquire kiya hai use yahan daal diya aur phir us folder ke andar ki jo info.json file hai usko fetch karke variable a mein daal diya
            let response = await a.json();// ab yahan parse kar diya .json mein aur store kara diya response variable mein
            // console.log(response);// Output will be object 
            let cardContainer = document.querySelector(".cardContainer")// cardContainer namak variable mein hamne cardContainer element ko le liya phir neeche uski html mein cards add kar diye jiske h2 mein response.title aur p mein response.description jo ki response namak variable se prapt hua hai after parsing the a with a.json, also image ki src mein cover.jpg jo image stored hai cs ya ncs folder mein uska link de diya hai
            cardContainer.innerHTML = cardContainer.innerHTML + `<div data-folder = "${folder}" class="card">
                        <div class="play">
                            <svg data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 24 24"
                                class="Svg-sc-ytk21e-0 bneLcE" width="25px" height="25px">
                                <path
                                    d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z">
                                </path>
                            </svg>
                        </div>
                        <img src="/songs/${folder}/cover.jpg" alt="">
                        <h2>${response.title}</h2>
                        <p>${response.description}</p>

                    </div>`
        }

    }

    // Load the playlist whenever card is clicked

    Array.from(document.getElementsByClassName("card")).forEach(e => {
        // console.log(e);
        e.addEventListener("click", async item => {
            // console.log(item,item.currentTarget.dataset);
            songs = await getSongs(`songs/${item.currentTarget.dataset.folder}`)
                     
        })
    })


}
async function main() {

    // Get the list of all song's href present in our directory
    await getSongs("songs/bollywood")
    // console.log(songs);

    // below line is to load the first song by default
    playMusic(songs[0], true)

    // Display all the albums on the page
    await displayAlbums()

    // Attach an event listener to play,next and previous buttons of the playbar

    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "pause.svg"
        }
        else {
            currentSong.pause()
            play.src = "play.svg"
        }
    })


// listen for timeupdate event

currentSong.addEventListener("timeupdate", () => {
    console.log(currentSong.currentTime, currentSong.duration);
    document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`
    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%"
})

// Add an eventListener to the seekbar to enable the seeking functionality

// getBoundingClientRect() function returns a DOMRect i.e DOM Rectange object which gives the information regarding where we are on the page with respect to the viewport

document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
    document.querySelector(".circle").style.left = percent + "%"
    currentSong.currentTime = ((currentSong.duration) * percent) / 100
})

// Add an eventListener for hamburger img
document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0"
})

// Add an eventListener for close button to close the hamburgerContainer
document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-120%"
})

// Add an eventListener for previous and next song buttons

// for previous button
previous.addEventListener("click", () => {
    console.log("previous clicked");
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    // console.log(songs, index);
    if ((index - 1) >= 0) {
        playMusic(songs[index - 1])
    }
})

// for next button
next.addEventListener("click", () => {
    console.log("next clicked");
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    // console.log(songs, index);
    if ((index + 1) < songs.length) {
        playMusic(songs[index + 1])
    }


})

// Add an event to volume
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
    console.log("setting volume to", e.target.value, "/ 100");
    // here below parseInt is used since the value property returns a string of the current range value like '50' or '60' and therefore to perform mathematical operations on it we first parse it into int and then perform the necessary operations, also divided by 100 because the volume property on the audio element currentSong has to be in the range of 0 to 1
    currentSong.volume = parseInt(e.target.value) / 100
    if(currentSong.volume>0){
        document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg","volume.svg")
    }
})


// Add EventListener to mute the track
document.querySelector(".volume>img").addEventListener("click",e=>{
    // console.log(e.target)
    // console.log("changing",e.target.src)
    // console.log(typeof(e.target.src));// will be a string
    
    if(e.target.src.includes("volume.svg")){
        e.target.src = e.target.src.replace("volume.svg","mute.svg")
        document.querySelector(".range").getElementsByTagName("input")[0].value = 0;// this .value property applied on the input target changes the value of the input bar to 0 that is the input bar value as seen on the bar will be at the begining  
        currentSong.volume = 0;// here the actual volume of the currentSong reduces or changes to zero and the visual representation to 0 is done by the above line of code⬆
    }
    else{
        e.target.src = e.target.src.replace("mute.svg","volume.svg")
        document.querySelector(".range").getElementsByTagName("input")[0].value = 10;// value on the bar gets to level 10
        currentSong.volume = 0.1;// and volume of the song gets to 10% or 0.1 out of 1
    }
    
})







}




main() 