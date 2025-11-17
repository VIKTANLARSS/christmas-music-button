const audio = new Audio('./sound/midnattråder.mp3');
const audio2 = new Audio('./sound/stillanatt.mp3');
const audio3 = new Audio('./sound/sankta_lucia.mp3')
const audio4 = new Audio('./sound/mössensjul.mp3');




document.getElementById("box1")
       .addEventListener("click", function() {
        audio.pause();
        audio.currentTime = 0;
        audio.play();
        console.log("Box 1 clicked");
    });

    document.getElementById("box2")
    .addEventListener("click", function() {
        audio.pause();
        audio.currentTime = 0;
        audio.play();
        console.log("Box 2 clicked");
    });
    document.getElementById("box3")
    .addEventListener("click", function() {
        audio.pause();
        audio.currentTime = 0;
        audio.play();
        console.log("Box 3 clicked");
    });

    document.getElementById("box4")
   .addEventListener("click", function() {
       audio.pause();
        audio.currentTime = 0;
        audio.play();
        console.log("Box 4 clicked");
    });