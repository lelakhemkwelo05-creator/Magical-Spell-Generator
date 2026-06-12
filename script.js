// Get elements
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredients = document.querySelectorAll("#ingredientsList li");

// Function to get random color
function getRandomColor() {
  const colors = ["red", "blue", "green", "purple", "gold", "pink"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Generate spell with countdown
generateButton.addEventListener("click", () => {
  let count = 3;
  spellArea.textContent = count;
  spellArea.style.backgroundColor = getRandomColor();

  const countdown = setInterval(() => {
    count--;
    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(countdown);
      const randomIngredient = ingredients[Math.floor(Math.random() * ingredients.length)].textContent;
      spellArea.textContent = `✨ Your spell uses: ${randomIngredient}! ✨`;
    }
  }, 1000);
});

// Reset button clears everything
resetButton.addEventListener("click", () => {
  spellArea.textContent = "";
  spellArea.style.backgroundColor = "";
});

