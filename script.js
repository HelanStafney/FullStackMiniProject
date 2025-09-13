
  // Get the display
  const display = document.getElementById("display");
  // Get all buttons
  const buttons = document.querySelectorAll("button");

  // Variable to store the current input
  let currentInput = "";

  // Loop through all buttons
  buttons.forEach(button => {
    button.addEventListener("click", () => {
     const value = button.textContent.trim();

     // Handle Clear (C or AC)
if (value.toUpperCase() === "C" || value.toUpperCase() === "AC") {
  currentInput = "";
  display.value = "";
  return; // stop — don't fall through and append anything
}

// Handle Equals
if (value === "=") {
  try {
    // replace all × and ÷ to JS operators, then eval
    const safeExpr = currentInput.split('×').join('*').split('÷').join('/');
    const result = eval(safeExpr);
    // handle divide-by-zero / non-finite results
    if (!isFinite(result)) throw new Error('Math error');
    currentInput = String(result);
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
  return;
}

// Default: append number/operator
currentInput += value;
display.value = currentInput;
21
    });
  });
