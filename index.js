let buttonColors = ["red", "green", "yellow", "blue"]
let gamePattern = []
let userClickedPattern = []
let levelNum = 0
let start = false
let secondChance = false
let attemptNum = 5

function nextSequence() {
    let randomNumber = Math.floor(Math.random() * 4)
    let randomChosenColor = buttonColors[randomNumber]

    userClickedPattern = [];

    gamePattern.push(randomChosenColor)

    let activeBox = document.querySelector("#" + randomChosenColor)
    activeBox.classList.add("colorRemoval")
    setTimeout(function(){
        activeBox.classList.remove("colorRemoval")
    }, 100);
    playSound(randomChosenColor)
    levelNum++
    $("h1").text("Level " + levelNum)
    attemptNum = 5
    
}

$(".box").click(function () {
if(!start) return;

    let userChosenColor = this.id
    userClickedPattern.push(userChosenColor)
    playSound(userChosenColor)
    animatePress(userChosenColor)
    checkAnswer(userClickedPattern.length - 1)
})

function playSound(name) {
    let audio = new Audio ("sounds/" + name + ".mp3")
    audio.onerror = function () {
    console.error("sound file missising " + name)
}

    audio.play()
}

function animatePress(currentColor) {
    let animation = document.querySelector("#" + currentColor)
    animation.classList.add("glow")
    setTimeout(function(){
        animation.classList.remove("glow")
    }, 100);

}

$(document).keypress(function () {
    if (!start) {
        $("h1").text("level " + levelNum)
        nextSequence()
        start = true
    }
    
})
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout( function() {
                nextSequence()
            }, 1000);
        }
    } else {
        if (attemptNum > 0) {
            attemptNum--
            TryAgain()
            
        }else {
            $("body").addClass("game-over")
            setTimeout( function(){
                $("body").removeClass("game-over")
            }, 200);

            playSound("wrong")

            $("h1").text("Game over, press any key to restart")

            startOver()
        }
        
    }
}
function startOver() {
    start = false
    gamePattern = []
    levelNum = 0
    secondChance = false
}
function TryAgain() {
    playSound("wrong")
    $("h1").text("Try again")
    $("body").addClass("game-over")
    setTimeout( function(){
        $("body").removeClass("game-over")
    }, 200);
    userClickedPattern = []
} 