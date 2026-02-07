import { musicList } from "./data.js";
let audioBody = document.getElementById("audio")
let audio = document.getElementById("mus")
let backward = document.querySelectorAll(".buttons")[0]
let pause = document.querySelectorAll(".buttons")[1]
let play = document.querySelectorAll(".buttons")[2]
let forward = document.querySelectorAll(".buttons")[3]
let range = document.getElementById("range")
let time = document.getElementById("time")
let i = 0


function addUi(i) {
    audioBody.innerHTML = `
    <div class="text-center">
        <img src="./image/${musicList[i].imagePath}"
            alt="audio" class="w-[150px] rounded-[20px] ">
        <h2 class="font-[700] text-[#404040]">${musicList[i].musicName}</h2>
        <h3 class="text-[#636363] ">${musicList[i].artistName}</h3>
    </div>
  `
    audio.src = `./audio/${musicList[i].musicPath}`
    range.max = musicList[i].duration
}
window.addEventListener("DOMContentLoaded", () => {
    addUi(i)
})
play.addEventListener("click", () => {
    audio.play()
    play.style.display = "none"
    pause.style.display = "inline"

})
pause.addEventListener("click", () => {
    audio.pause()
    pause.style.display = "none"
    play.style.display = "inline"

})
forward.addEventListener("click", () => {

    i < 4 ? i++ : i = 0

    addUi(i)
    audio.play()
    play.style.display = "none"
    pause.style.display = "inline"
})
backward.addEventListener("click", () => {

    i > 0 ? i-- : i = 4

    addUi(i)
    audio.play()
    play.style.display = "none"
    pause.style.display = "inline"
})
audio.addEventListener("timeupdate", () => {
    range.value = audio.currentTime;
    let min = Math.trunc(audio.currentTime / 60);
    let sec = Math.trunc(audio.currentTime % 60);
    time.innerHTML = ` ${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`

})

range.addEventListener("input", () => {
    audio.currentTime = range.value
    audio.play()
    play.style.display = "none"
    pause.style.display = "inline"
})

audio.addEventListener("ended", () => {
    i < 4 ? i++ : i = 0
    console.log(i);

    addUi(i)
    audio.play()
    play.style.display = "none"
    pause.style.display = "inline"
})