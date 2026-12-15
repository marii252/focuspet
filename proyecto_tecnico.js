// button sound effect
const btn_start = document.getElementById('btn_start');
    const audio_start = document.getElementById('audio_start');

        btn_start.addEventListener('click', () => {
        audio_start.currentTime = 0;
        audio_start.play();
         });
    