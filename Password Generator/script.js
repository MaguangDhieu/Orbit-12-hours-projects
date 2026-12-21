const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const copyLabel = document.getElementById("copy-label");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.getElementById("strength-label");

const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

function getRandomIndex(max) {
  const randomValues = new Uint32Array(1);

  crypto.getRandomValues(randomValues);

  return randomValues[0] % max;
}

function generatePassword() {
  const length = Number(lengthSlider.value);
  const selectedSets = [];

  if (uppercaseCheckbox.checked) selectedSets.push(characterSets.uppercase);
  if (lowercaseCheckbox.checked) selectedSets.push(characterSets.lowercase);
  if (numbersCheckbox.checked) selectedSets.push(characterSets.numbers);
  if (symbolsCheckbox.checked) selectedSets.push(characterSets.symbols);

  if (selectedSets.length === 0) {
    lowercaseCheckbox.checked = true;
    selectedSets.push(characterSets.lowercase);
  }

  const passwordCharacters = [];

  selectedSets.forEach((characters) => {
    passwordCharacters.push(characters[getRandomIndex(characters.length)]);
  });

  const allCharacters = selectedSets.join("");

  while (passwordCharacters.length < length) {
    passwordCharacters.push(allCharacters[getRandomIndex(allCharacters.length)]);
  }

  for (let index = passwordCharacters.length - 1; index > 0; index -= 1) {
    const randomIndex = getRandomIndex(index + 1);
    [passwordCharacters[index], passwordCharacters[randomIndex]] =
      [passwordCharacters[randomIndex], passwordCharacters[index]];
  }

  const password = passwordCharacters.join("");
  passwordInput.value = password;
  updateStrength(password);
}

function updateStrength(password) {
  let score = 0;

  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) {
    strengthText.textContent = "Weak";
    strengthBar.style.width = "33%";
    strengthBar.style.backgroundColor = "var(--weak-color)";
  } else if (score <= 4) {
    strengthText.textContent = "Medium";
    strengthBar.style.width = "66%";
    strengthBar.style.backgroundColor = "var(--medium-color)";
  } else {
    strengthText.textContent = "Strong";
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "var(--strong-color)";
  }
}

async function copyPassword() {
  if (!passwordInput.value) return;

  try {
    await navigator.clipboard.writeText(passwordInput.value);
  } catch {
    passwordInput.select();
    document.execCommand("copy");
  }

  copyLabel.textContent = "Copied";
  copyButton.setAttribute("aria-label", "Password copied");
  copyButton.title = "Password copied";

  setTimeout(() => {
    copyLabel.textContent = "Copy";
    copyButton.setAttribute("aria-label", "Copy password");
    copyButton.title = "Copy password";
  }, 1200);
}

lengthSlider.addEventListener("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

generatePassword();