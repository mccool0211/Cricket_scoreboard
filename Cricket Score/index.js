let score = 0;
let wicket = 0;
let first_innings_runs = 0;
let first_innings_wickets = 0;
const scoreNow = document.getElementById("runs");
const wicketNow = document.getElementById("wicket")
const firstInningsRuns = document.getElementById("first_innings_runs");
const secondInningsRuns = document.getElementById("second_innings_runs");
const firstInningsWickets = document.getElementById("first_innings_wickets");
const secondInningsWickets = document.getElementById("second_innings_wickets");

function updateDisplay() {
    scoreNow.innerText = score;
    wicketNow.innerText = wicket;
}

function endFirstInnings() {
    first_innings_runs = score;
    first_innings_wickets = wicket;

    firstInningsRuns.innerText = first_innings_runs;
    firstInningsWickets.innerText = first_innings_wickets;
}

function endSecondInnings() {
    second_innings_runs = score;
    second_innings_wickets = wicket;

    secondInningsRuns.innerText = second_innings_runs;
    secondInningsWickets.innerText = second_innings_wickets;
}

updateDisplay();

function plusOne() {
    score += 1;
    updateDisplay();
}
function plusTwo() {
    score += 2;
    updateDisplay();
}
function plusThree() {
    score += 3;
    updateDisplay();
}
function plusFour() {
    score += 4;
    updateDisplay();
}
function plusSix() {
    score += 6;
    updateDisplay();
}
function reset() {
    score = 0;
    wicket = 0;
    updateDisplay();
}

function wicket_taken() {
    wicket += 1;
    updateDisplay();
}

function closeFirstInnings() {
    endFirstInnings()
    score = 0;
    wicket = 0;
    updateDisplay();
}

function closeSecondInnings() {
    endSecondInnings()
    score = 0;
    wicket = 0;
    updateDisplay();
}