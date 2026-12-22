function changeText() {
 document.getElementById("textChange").innerHTML="Thanks for liking my Webpage";
}

var space = " ";
var pos = 0;
var msg = "User 19";

function Scroll(){
document.title = msg.substring(pos, msg.length) + space +msg.substring(0,pos);

pos++;
if (pos > msg.length) pos = 0;
window.setTimeout("Scroll()", 0);
}
Scroll();

// Feature 1: Change Text
function changeText() {
    document.getElementById("textChange").innerHTML =
    "Thanks for visiting my webpage!";
}

// Feature 2: Change Background Color
function changeBackground() {
    document.body.style.backgroundColor = "lightblue";
}

// Feature 3: Show Alert
function showAlert() {
    alert("Welcome to my webpage!");
}

// Feature 4: Display Current Date
function showDate() {
    document.getElementById("date").innerHTML =
    new Date().toDateString();
}

// Feature 5: Hide Text
function hideText() {
    document.getElementById("hideText").style.display = "none";
}

// Feature 6: Show Text Again
function showText() {
    document.getElementById("hideText").style.display = "block";
}

// Feature 7: Change Font Size
function changeFont() {
    document.getElementById("fontText").style.fontSize = "30px";
}

// Feature 8: Random Text Color
function randomColor() {
    var colors = ["red", "blue", "green", "purple", "orange"];
    var random = Math.floor(Math.random() * colors.length);

    document.getElementById("colorText").style.color = colors[random];
}
