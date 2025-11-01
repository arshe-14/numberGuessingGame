// Home Screen Part Start
let homeScreen = document.getElementById("homeScreen");
let gamingHeading = document.getElementById("gamingHeading");
let nameInput = document.getElementById("nameInput");
let startBtn = document.getElementById("startBtn");
let errorMsg = document.getElementById("errorMsg");

startBtn.addEventListener("click", () => {
  let nameInputValue = nameInput.value;
  if (nameInputValue == "") {
    errorMsg.removeAttribute("hidden");
  } else {
    playerOneScreen.removeAttribute("hidden", true);
    homeScreen.setAttribute("hidden", true);
    playerOneName.inner;
    playerOneName.innerText = nameInput.value;
  }
});

// Home Screen Part End

// Player One Screen Part Start
let playerOneScreen = document.getElementById("playerOneScreen");
let playerOneName = document.getElementById("playerOneName");
let playerOneNumberInput = document.getElementById("playerOneNumberInput");
let playerOneSubmitBtn = document.getElementById("playerOneSubmitBtn");
let missingNumberMsg = document.getElementById("missingNumberMsg");

playerOneSubmitBtn.addEventListener("click", () => {
  let playerOneNumberInputValue = playerOneNumberInput.value;

  if (playerOneNumberInputValue === "") {
    missingNumberMsg.removeAttribute("hidden");
  } else if (
    playerOneNumberInputValue >= 0 &&
    playerOneNumberInputValue <= 20
  ) {
    playerOneScreen.setAttribute("hidden", true);
    playerTwoScreen.removeAttribute("hidden");
  } else {
    warningOneForP1.removeAttribute("hidden");
    missingNumberMsg.setAttribute("hidden", true);
  }
});

// Player One Screen Part End

// Player Two Screen Part Start
let playerTwoScreen = document.getElementById("playerTwoScreen");
let playerTwoName = document.getElementById("playerTwoName");
let playerTwoNameInput = document.getElementById("playerTwoNameInput");
let playerTwoStartBtn = document.getElementById("playerTwoStartBtn");
let missingNameMsg = document.getElementById("missingNameMsg");

playerTwoStartBtn.addEventListener("click", () => {
  let playerTwoNameInputValue = playerTwoNameInput.value;
  if (playerTwoNameInputValue == "") {
    missingNameMsg.removeAttribute("hidden");
  } else {
    let playerTwoC1InputValue = playerTwoC1Input.value;
    playerTwoC1.removeAttribute("hidden");
    playerTwoScreen.setAttribute("hidden", true);
    playerTwoC1Name.innerText = playerTwoNameInput.value;
  }
});
// Player Two Screen Part End

// Player Two Chance One Part Start
let playerTwoC1 = document.getElementById("playerTwoC1");
let playerTwoC1Name = document.getElementById("playerTwoC1Name");
let playerTwoC1Input = document.getElementById("playerTwoC1Input");
let guessOne = document.getElementById("guessOne");

guessOne.addEventListener("click", () => {
  let playerTwoC1InputValue = playerTwoC1Input.value;
  if (playerTwoC1InputValue == playerOneNumberInput.value) {
    winnerPart.removeAttribute("hidden");
    playerTwoC1.setAttribute("hidden", true);
    winnerName.innerText = playerTwoNameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  } else {
    playerTwoC2.removeAttribute("hidden");
    playerTwoC1.setAttribute("hidden", true);
    playerTwoC2Name.innerText = playerTwoNameInput.value;
  }
});

// Player Two Chance One Part End

// Winner Part Start
let winnerPart = document.getElementById("winnerPart");
let winnerName = document.getElementById("winnerName");
let winnerNumber = document.getElementById("winnerNumber");
// Winner Part End

// Player Two Chance Two Part Start
let playerTwoC2 = document.getElementById("playerTwoC2");
let playerTwoC2Name = document.getElementById("playerTwoC2Name");
let playerTwoC2Input = document.getElementById("playerTwoC2Input");
let guessTwo = document.getElementById("guessTwo");
let wrongC2 = document.getElementById("wrongC2");

guessTwo.addEventListener("click", () => {
  let playerTwoC2InputValue = playerTwoC2Input.value;
  if (playerTwoC2InputValue == playerOneNumberInput.value) {
    winnerPart.removeAttribute("hidden");
    playerTwoC2.setAttribute("hidden", true);
    winnerName.innerText = playerTwoNameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  } else {
    playerTwoC3.removeAttribute("hidden");
    playerTwoC2.setAttribute("hidden", true);
    playerTwoC3Name.innerText = playerTwoNameInput.value;
  }
});

// Player Two Chance Two Part End

// Player Two Chance Three Part Start
let playerTwoC3 = document.getElementById("playerTwoC3");
let playerTwoC3Name = document.getElementById("playerTwoC3Name");
let playerTwoC3Input = document.getElementById("playerTwoC3Input");
let guessThree = document.getElementById("guessThree");
let wrongC3 = document.getElementById("wrongC3");

guessThree.addEventListener("click", () => {
  let playerTwoC3InputValue = playerTwoC3Input.value;
  if (playerTwoC3InputValue == playerOneNumberInput.value) {
    winnerPart.removeAttribute("hidden");
    playerTwoC3.setAttribute("hidden", true);
    winnerName.innerText = playerTwoNameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  } else {
    playerTwoC4.removeAttribute("hidden");
    playerTwoC3.setAttribute("hidden", true);
    playerTwoC4Name.innerText = playerTwoNameInput.value;
  }
});
// Player Two Chance Three Part End

// Player Two Chance Four Part Start
let playerTwoC4 = document.getElementById("playerTwoC4");
let playerTwoC4Name = document.getElementById("playerTwoC4Name");
let playerTwoC4Input = document.getElementById("playerTwoC4Input");
let guessFour = document.getElementById("guessFour");
let wrongC4 = document.getElementById("wrongC4");

guessFour.addEventListener("click", () => {
  let playerTwoC4InputValue = playerTwoC4Input.value;
  if (playerTwoC4InputValue == playerOneNumberInput.value) {
    winnerPart.removeAttribute("hidden");
    playerTwoC4.setAttribute("hidden", true);
    winnerName.innerText = playerTwoNameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  } else {
    playerTwoC5.removeAttribute("hidden");
    playerTwoC4.setAttribute("hidden", true);
    playerTwoC5Name.innerText = playerTwoNameInput.value;
  }
});
// Player Two Chance Four Part End

// Player Two Chance Five Part Start
let playerTwoC5 = document.getElementById("playerTwoC5");
let playerTwoC5Name = document.getElementById("playerTwoC5Name");
let playerTwoC5Input = document.getElementById("playerTwoC5Input");
let guessFive = document.getElementById("guessFive");
let wrongC5 = document.getElementById("wrongC5");

guessFive.addEventListener("click", () => {
  let playerTwoC5InputValue = playerTwoC5Input.value;
  if (playerTwoC5InputValue == playerOneNumberInput.value) {
    winnerPart.removeAttribute("hidden");
    playerTwoC5.setAttribute("hidden", true);
    winnerName.innerText = playerTwoNameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  } else {
    winnerPart.removeAttribute("hidden");
    playerTwoC5.setAttribute("hidden", true);
    winnerName.innerText = nameInput.value;
    winnerNumber.innerText = `The number was ${playerOneNumberInput.value}.`;
  }
});
// Player Two Chance Five Part End
