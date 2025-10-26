const controles = document.getElementById("controls");
controles.style.display = "none";
let randomNumber = Math.floor(Math.random() * 100);
let count = 0;
const input = document.getElementById("input");
const result = document.getElementById("message");
const submitBtn = document.getElementById("submit");

document.body.onkeyup = function (e) {
  if (
    (e.key == " " || e.code == "Space" || e.keyCode == 32) &&
    count < randomNumber
  ) {
    count++;
  }
  if (count === randomNumber) {
    controles.style.display = "flex";
  }
};

function submitCount() {
  const inputValue = input.value;
  controles.style.display = "none";

  if (inputValue == randomNumber) {
    result.textContent = "Congratulations! You guessed the correct number.";
  } else {
    result.textContent = `Sorry, the correct number was ${randomNumber}. You entered ${inputValue}.`;
  }
}
submitBtn.addEventListener("click", submitCount);
