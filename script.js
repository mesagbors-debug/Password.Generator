// Get reference to password display element
const passwordDisplay = document.getElementById("passwordDisplay");
// Get reference to copy button element
const copyBtn = document.getElementById("copyBtn");
// Get reference to length slider input element
const lengthSlider = document.getElementById("lengthSlider");
// Get reference to length value display element
const lengthValue = document.getElementById("lengthValue");
// Get reference to uppercase checkbox element
const uppercase = document.getElementById("uppercase");
// Get reference to lowercase checkbox element
const lowercase = document.getElementById("lowercase");
// Get reference to numbers checkbox element
const numbers = document.getElementById("numbers");
// Get reference to symbols checkbox element
const symbols = document.getElementById("symbols");
// Get reference to generate button element
const generateBtn = document.getElementById("generateBtn");
// Get reference to strength text display element
const strengthText = document.getElementById("strengthText");
// Get reference to strength fill bar element
const strengthFill = document.getElementById("strengthFill");
// Get reference to toast notification element
const toast = document.getElementById("toast");

// Define constant string containing all uppercase letters
const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// Define constant string containing all lowercase letters
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
// Define constant string containing all numeric digits
const NUMBER_CHARS = "0123456789";
// Define constant string containing special symbol characters
const SYMBOL_CHARS = "!@#$%^&*()_+[]{}<>?/|~";

// Add event listener to length slider for real-time updates
lengthSlider.addEventListener("input", () => {
  // Update the displayed length value whenever slider changes
  lengthValue.textContent = lengthSlider.value;
});

// Function to display a temporary notification message
function showToast(message) {
  // Set the toast message text
  toast.textContent = message;
  // Add the show class to make toast visible
  toast.classList.add("show");
  // Remove show class after 1.5 seconds to hide toast
  setTimeout(() => toast.classList.remove("show"), 1500);
}

// Function to build a string of available characters based on selected options
function getSelectedCharSet() {
  // Initialize empty string to store combined character set
  let chars = "";
  // Add uppercase letters if checkbox is selected
  if (uppercase.checked) chars += UPPERCASE_CHARS;
  // Add lowercase letters if checkbox is selected
  if (lowercase.checked) chars += LOWERCASE_CHARS;
  // Add numeric digits if checkbox is selected
  if (numbers.checked) chars += NUMBER_CHARS;
  // Add special symbols if checkbox is selected
  if (symbols.checked) chars += SYMBOL_CHARS;
  // Return the combined character set string
  return chars;
}

// Function to generate a random password based on user settings
function generatePassword() {
  // Get desired password length from slider
  const length = parseInt(lengthSlider.value);
  // Get available characters based on selected options
  const chars = getSelectedCharSet();

  // Check if at least one character type is selected
  if (!chars) {
    // Show error message if no options selected
    showToast("Select at least one option.");
    // Return empty string to indicate generation failure
    return "";
  }

  // Initialize password string
  let password = "";
  // Initialize array to store selected character type arrays
  const selectedTypes = [];

  // Add uppercase array if selected
  if (uppercase.checked) selectedTypes.push(UPPERCASE_CHARS);
  // Add lowercase array if selected
  if (lowercase.checked) selectedTypes.push(LOWERCASE_CHARS);
  // Add numbers array if selected
  if (numbers.checked) selectedTypes.push(NUMBER_CHARS);
  // Add symbols array if selected
  if (symbols.checked) selectedTypes.push(SYMBOL_CHARS);

  // Ensure password contains at least one character from each selected type
  selectedTypes.forEach(set => {
    // Add random character from each selected type to password
    password += set[Math.floor(Math.random() * set.length)];
  });

  // Fill remaining password length with random characters from any selected type
  for (let i = password.length; i < length; i++) {
    // Add random character from combined character set
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // Shuffle password characters and return as string
  return password.split("").sort(() => Math.random() - 0.5).join("");
}

// Function to calculate and display password strength
function updateStrength(password) {
  // If no password exists, show no strength rating
  if (!password) {
    // Set strength text to dash
    strengthText.textContent = "–";
    // Set bar width to 0%
    strengthFill.style.width = "0%";
    // Reset class to base strength-fill
    strengthFill.className = "strength-fill";
    // Exit function
    return;
  }

  // Initialize strength score counter
  let score = 0;
  // Award point for password length >= 8
  if (password.length >= 8) score++;
  // Award point for password length >= 12
  if (password.length >= 12) score++;
  // Award point for containing uppercase letter
  if (/[A-Z]/.test(password)) score++;
  // Award point for containing lowercase letter
  if (/[a-z]/.test(password)) score++;
  // Award point for containing numeric digit
  if (/[0-9]/.test(password)) score++;
  // Award point for containing special symbol
  if (/[^A-Za-z0-9]/.test(password)) score++;

  // Default to weak strength setting
  let strength = "weak";
  // Set default bar width to 30%
  let width = "30%";
  // Set default CSS class with weak styling
  let cls = "strength-fill strength-weak";

  // Check if score is high enough for strong rating
  if (score >= 5) {
    // Set strength to strong
    strength = "strong";
    // Set bar width to 100%
    width = "100%";
    // Set CSS class with strong styling
    cls = "strength-fill strength-strong";
  } // Check if score is high enough for medium rating
  else if (score >= 3) {
    // Set strength to medium
    strength = "medium";
    // Set bar width to 65%
    width = "65%";
    // Set CSS class with medium styling
    cls = "strength-fill strength-medium";
  }

  // Update strength text display
  strengthText.textContent = strength;
  // Update bar width
  strengthFill.style.width = width;
  // Update bar color via CSS class
  strengthFill.className = cls;
}

// Add click event listener to generate button
generateBtn.addEventListener("click", () => {
  // Generate new password
  const password = generatePassword();
  // Exit if no password was generated (no options selected)
  if (!password) return;
  // Display the generated password
  passwordDisplay.textContent = password;
  // Update strength indicator for new password
  updateStrength(password);
});

// Add click event listener to copy button
copyBtn.addEventListener("click", async () => {
  // Get password text and remove whitespace
  const text = passwordDisplay.textContent.trim();
  // Check if text is empty or is the placeholder text
  if (!text || text.startsWith("Click")) {
    // Show error message if nothing to copy
    showToast("No password to copy.");
    // Exit function
    return;
  }

  // Copy password to system clipboard using async API
  await navigator.clipboard.writeText(text);
  // Show success message
  showToast("Password copied!");
});

// Generate initial password on page load
const initialPassword = generatePassword();
// Display the initial password
passwordDisplay.textContent = initialPassword;
// Update strength indicator for initial password
updateStrength(initialPassword);
