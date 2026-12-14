
const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.muted = false;

        music.play();

        musicButton.textContent = "MUTE MUSIC";

    } else {

        music.muted = !music.muted;

        if (music.muted) {
            musicButton.textContent = "UNMUTE MUSIC";
        } else {
            musicButton.textContent = "MUTE MUSIC";
        }

    }

});
