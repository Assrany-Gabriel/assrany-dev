document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.b1');
    buttons.forEach(button => {
        button.addEventListener('mouseover', function() {
            const audio = new Audio('../audio/chord7.mp3');
            audio.play();
        });
        button.addEventListener('click', function() {
            const audio = new Audio('../audio/TMNB.mp3');
            audio.play();
        });
    });
});

const botoes = document.querySelectorAll(".b2");
const som = document.getElementById("som");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        som.currentTime = 0;
        som.play();
    });
});
