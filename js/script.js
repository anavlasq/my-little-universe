
var messages = [
    "I love pink",
    "I enjoy watching figure skating",
    "I really love sharks",
    "I love crochet"
];

var messageButton = document.getElementById("message-button");
var messageText = document.getElementById("random-message");

function showRandomMessage() {
    var number = Math.floor(Math.random() * messages.length);
    messageText.textContent = messages[number];
}

messageButton.addEventListener("click", showRandomMessage);


var curiosityButton = document.getElementById("curiosity-button");
var curiosities = document.getElementById("curiosities");

function toggleCuriosities() {
    if (curiosities.hidden) {
        curiosities.hidden = false;
        curiosityButton.textContent = "Hide my curiosities";
    } else {
        curiosities.hidden = true;
        curiosityButton.textContent = "A few more little curiosities";
    }
}

curiosityButton.addEventListener("click", toggleCuriosities);
