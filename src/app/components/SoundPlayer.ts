'use client'

let clickAudio: HTMLAudioElement | null = null;
let successAudio: HTMLAudioElement | null = null;
let wrongAudio: HTMLAudioElement | null = null;
let mfAudio: HTMLAudioElement | null = null;
let clapAudio: HTMLAudioElement | null = null;


// click sound 
export const playClick = () => {
  if (!clickAudio) {
    clickAudio = new Audio('/audio/click.mp3');
    clickAudio.volume = 0.4;
  }
  clickAudio.currentTime = 0; 
  clickAudio.play();
}

//  success sound 
export const playSuccess = () => {
  if (!successAudio) {
    successAudio = new Audio('/audio/successful.mp3');
    successAudio.volume = 0.4
  }
  successAudio.currentTime = 0
  successAudio.play()
}

// wrong answer
export const playWrong = () => {
    if(!wrongAudio){
    wrongAudio = new Audio('/audio/wrong.mp3')
    wrongAudio.volume = 0.4
    }
    wrongAudio.currentTime = 0
    wrongAudio.play()
}

// morning flower
export const playMf = () => {
   if (!mfAudio) {
    mfAudio = new Audio('/audio/morning_flower.mp3') 
    mfAudio.loop = true 
  }
    mfAudio.play()
}

export const stopSong = () => {
  if (mfAudio) 
    mfAudio.pause()
}

export const playClap = () => {
  if (!clapAudio) {
    clapAudio = new Audio('/audio/Claps.mp3');
    clapAudio.volume = 0.4
  }
  clapAudio.currentTime = 0
  clapAudio.play()
}