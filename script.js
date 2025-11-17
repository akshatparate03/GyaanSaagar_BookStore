// BOOK DATABASE

const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 12.99,
    image:
      "https://m.media-amazon.com/images/I/81TLiZrasVL._UF1000,1000_QL80_.jpg",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 14.99,
    image:
      "https://m.media-amazon.com/images/I/81gkyAx5-RL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    price: 13.99,
    image:
      "https://m.media-amazon.com/images/I/81qZ5kGMQ1L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 11.99,
    image:
      "https://m.media-amazon.com/images/I/81Scutrtj4L._UF1000,1000_QL80_.jpg",
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    price: 10.99,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQzJq5nbdRs0YEPIi3pB82hPfjD547YVMC6g&s",
  },
  {
    id: 6,
    title: "Brave New World",
    author: "Aldous Huxley",
    price: 13.99,
    image: "https://m.media-amazon.com/images/I/91D4YvdC0dL.jpg",
  },
  {
    id: 7,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    price: 15.99,
    image:
      "https://m.media-amazon.com/images/I/81mCE+uclxL._UF1000,1000_QL80_.jpg",
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    price: 16.99,
    image: "https://m.media-amazon.com/images/I/815GrZMJQcL.jpg",
  },
];

// AUTH FUNCTIONS

// Gmail validation with strict rules
function validateGmail(email) {
  const gmailRegex = /^[a-zA-Z0-9._-]+@gmail\.com$/;
  if (!gmailRegex.test(email)) {
    return {
      valid: false,
      error: "Please enter a valid Gmail address (e.g., user@gmail.com)",
    };
  }
  return { valid: true };
}

function sendOTP() {
  const email = document.getElementById("register-email").value;
  const emailError = document.getElementById("email-error");
  emailError.textContent = "";

  const validation = validateGmail(email);
  if (!validation.valid) {
    emailError.textContent = validation.error;
    return;
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  sessionStorage.setItem("generatedOTP", otp);
  sessionStorage.setItem("userEmail", email);

  sendOTPViaGmail(email, otp);

  // Show success message
  alert("OTP sent to your Gmail! Check your inbox.");

  // Move to OTP step
  document.getElementById("step-email").style.display = "none";
  document.getElementById("step-otp").style.display = "block";
}

function sendOTPViaGmail(email, otp) {
  const scriptUrl =
    "https://script.google.com/macros/s/AKfycbyDTluVsbbM8e-0F-yx67KrUdVzpE5evHKTPSJyFmruTPkKxcWp2e37sWZd7LHkFYnQ/exec";

  const data = {
    email: email,
    otp: otp,
    subject: "GyaanSaagar - Your OTP for Registration",
    message: `Your One-Time Password (OTP) for GyaanSaagar registration is: ${otp}\n\nThis OTP is valid for 10 minutes.\n\nIf you didn't request this, please ignore this email.`,
  };

  // Send OTP to user's Gmail via Google Apps Script
  fetch(scriptUrl, {
    method: "POST",
    body: JSON.stringify(data),
  })
    .then((response) => {
      console.log("OTP email sent successfully");
    })
    .catch((error) => {
      console.log("Error sending OTP email:", error);
      // Fallback: Show OTP in browser if email fails
      alert(`OTP: ${otp} (Email service error - showing OTP here)`);
    });
}

// Verify OTP
function verifyOTP() {
  const otpInput = document.getElementById("otp-input").value;
  const otpError = document.getElementById("otp-error");
  const generatedOTP = sessionStorage.getItem("generatedOTP");

  otpError.textContent = "";

  if (!otpInput) {
    otpError.textContent = "Please enter OTP";
    return;
  }

  if (otpInput !== generatedOTP) {
    otpError.textContent = "Invalid OTP. Please try again.";
    return;
  }

  // Move to account details step
  document.getElementById("step-otp").style.display = "none";
  document.getElementById("step-details").style.display = "block";

  // Setup password validation listener
  const passwordInput = document.getElementById("password");
  passwordInput.addEventListener("input", validatePassword);
}

// Back to email step
function backToEmail() {
  document.getElementById("step-otp").style.display = "none";
  document.getElementById("step-email").style.display = "block";
  document.getElementById("otp-input").value = "";
  document.getElementById("otp-error").textContent = "";
}

// Validate full name (only alphabets)
function validateName(name) {
  const nameRegex = /^[a-zA-Z\s]+$/;
  return nameRegex.test(name);
}

// Password validation with live feedback
function validatePassword() {
  const password = document.getElementById("password").value;
  const registerBtn = document.getElementById("register-btn");

  // Check each rule
  const rules = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
  };

  // Update UI for each rule
  updateRuleUI("rule-length", rules.length);
  updateRuleUI("rule-lowercase", rules.lowercase);
  updateRuleUI("rule-uppercase", rules.uppercase);
  updateRuleUI("rule-number", rules.number);
  updateRuleUI("rule-special", rules.special);

  // Enable register button if all rules are met and name is valid
  const fullName = document.getElementById("full-name").value;
  const allRulesMet = Object.values(rules).every((rule) => rule === true);
  const nameValid = validateName(fullName);

  registerBtn.disabled = !(allRulesMet && nameValid);
}

// Update rule UI with checkmark or X
function updateRuleUI(ruleId, isValid) {
  const ruleElement = document.getElementById(ruleId);
  const icon = ruleElement.querySelector(".icon");

  if (isValid) {
    ruleElement.classList.add("valid");
    icon.textContent = "✓";
  } else {
    ruleElement.classList.remove("valid");
    icon.textContent = "✗";
  }
}

// Full name input validation
document.addEventListener("DOMContentLoaded", () => {
  const fullNameInput = document.getElementById("full-name");
  if (fullNameInput) {
    fullNameInput.addEventListener("input", () => {
      const registerBtn = document.getElementById("register-btn");
      const password = document.getElementById("password").value;
      const fullName = fullNameInput.value;

      const rules = {
        length: password.length >= 8,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
      };

      const allRulesMet = Object.values(rules).every((rule) => rule === true);
      const nameValid = validateName(fullName);
      registerBtn.disabled = !(allRulesMet && nameValid);
    });
  }
});

// Register user
// Updated Register function with PHP validation
async function register() {
  const email = sessionStorage.getItem("userEmail");
  const fullName = document.getElementById("full-name").value;
  const password = document.getElementById("password").value;

  const nameError = document.getElementById("name-error");
  const passwordError = document.getElementById("password-error");

  nameError.textContent = "";
  passwordError.textContent = "";

  // Send to PHP for validation
  const formData = new FormData();
  formData.append("email", email);
  formData.append("fullname", fullName);
  formData.append("password", password);

  try {
    const response = await fetch("validate_register.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!result.success) {
      // Display PHP validation errors
      if (result.errors.email) {
        alert(result.errors.email);
        return;
      }
      if (result.errors.fullname) {
        nameError.textContent = result.errors.fullname;
        return;
      }
      if (result.errors.password) {
        passwordError.textContent = result.errors.password;
        return;
      }
      return;
    }

    // PHP validation passed, save user
    const encodedPassword = btoa(password);
    const user = {
      email,
      name: fullName,
      password: encodedPassword,
    };

    localStorage.setItem(`user_${email}`, JSON.stringify(user));
    sessionStorage.setItem("currentUser", email);

    alert("Account created successfully!");
    clearAuthForm();
    updateAuthUI();
    window.location.href = "index.html";
  } catch (error) {
    console.error("PHP validation error:", error);
    // Fallback to client-side validation
    if (!validateName(fullName)) {
      nameError.textContent = "Full name must contain only letters and spaces";
      return;
    }

    const encodedPassword = btoa(password);
    const user = {
      email,
      name: fullName,
      password: encodedPassword,
    };

    localStorage.setItem(`user_${email}`, JSON.stringify(user));
    sessionStorage.setItem("currentUser", email);

    alert("Account created successfully!");
    clearAuthForm();
    updateAuthUI();
    window.location.href = "index.html";
  }
}

// Login user
// Updated Login function with PHP validation
async function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const emailError = document.getElementById("login-email-error");
  const passwordError = document.getElementById("login-password-error");

  emailError.textContent = "";
  passwordError.textContent = "";

  // Send to PHP for validation
  const formData = new FormData();
  formData.append("email", email);
  formData.append("password", password);

  try {
    const response = await fetch("validate_login.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!result.success) {
      // Display PHP validation errors
      if (result.errors.email) {
        emailError.textContent = result.errors.email;
      }
      if (result.errors.password) {
        passwordError.textContent = result.errors.password;
      }
      return;
    }

    // PHP validation passed, now check credentials
    const storedUser = localStorage.getItem(`user_${email}`);
    if (!storedUser) {
      emailError.textContent = "Invalid email or password";
      return;
    }

    const user = JSON.parse(storedUser);
    const storedPassword = user.password;
    const encodedPassword = btoa(password);

    if (storedPassword !== encodedPassword) {
      passwordError.textContent = "Invalid email or password";
      return;
    }

    // Set current session
    sessionStorage.setItem("currentUser", email);
    alert("Logged in successfully!");
    updateAuthUI();
    window.location.href = "index.html";
  } catch (error) {
    console.error("PHP validation error:", error);
    // Fallback to client-side validation
    if (!email || !password) {
      if (!email) emailError.textContent = "Email is required";
      if (!password) passwordError.textContent = "Password is required";
      return;
    }

    // Continue with normal login process
    const storedUser = localStorage.getItem(`user_${email}`);
    if (!storedUser) {
      emailError.textContent = "Invalid email or password";
      return;
    }

    const user = JSON.parse(storedUser);
    const encodedPassword = btoa(password);

    if (user.password !== encodedPassword) {
      passwordError.textContent = "Invalid email or password";
      return;
    }

    sessionStorage.setItem("currentUser", email);
    alert("Logged in successfully!");
    updateAuthUI();
    window.location.href = "index.html";
  }
}

// Logout user
function logout() {
  sessionStorage.removeItem("currentUser");
  updateAuthUI();
  window.location.href = "index.html";
}

// Clear auth form
function clearAuthForm() {
  document.getElementById("register-email").value = "";
  document.getElementById("otp-input").value = "";
  document.getElementById("full-name").value = "";
  document.getElementById("password").value = "";
  document.getElementById("login-email").value = "";
  document.getElementById("login-password").value = "";

  // Reset steps to email
  document.getElementById("step-email").style.display = "block";
  document.getElementById("step-otp").style.display = "none";
  document.getElementById("step-details").style.display = "none";

  // Clear error messages
  document
    .querySelectorAll(".error-msg")
    .forEach((el) => (el.textContent = ""));
}

// Toggle between register and login forms
function toggleAuth() {
  const registerBox = document.getElementById("register-box");
  const loginBox = document.getElementById("login-box");

  if (registerBox.style.display !== "none") {
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  } else {
    registerBox.style.display = "block";
    loginBox.style.display = "none";
  }

  clearAuthForm();
}

// Update Auth UI based on login status
function updateAuthUI() {
  const currentUser = sessionStorage.getItem("currentUser");
  const navAuth = document.getElementById("nav-auth");
  const navLogout = document.getElementById("nav-logout");

  if (navAuth && navLogout) {
    if (currentUser) {
      navAuth.style.display = "none";
      navLogout.style.display = "block";
    } else {
      navAuth.style.display = "block";
      navLogout.style.display = "none";
    }
  }
}

// BOOKS AND CART FUNCTIONS

// Display featured books on home page
function displayFeaturedBooks() {
  const featuredBooksContainer = document.getElementById("featured-books");
  if (!featuredBooksContainer) return;

  const featuredBooks = books.slice(0, 4);
  featuredBooksContainer.innerHTML = featuredBooks
    .map((book) => createBookCard(book))
    .join("");
}

// Display all books on catalogue page
function displayAllBooks(booksToDisplay = books) {
  const booksGrid = document.getElementById("books-grid");
  const noResults = document.getElementById("no-results");

  if (!booksGrid) return;

  if (booksToDisplay.length === 0) {
    booksGrid.innerHTML = "";
    noResults.style.display = "block";
  } else {
    booksGrid.innerHTML = booksToDisplay
      .map((book) => createBookCard(book))
      .join("");
    noResults.style.display = "none";
  }
}

// Create book card HTML
function createBookCard(book) {
  return `
    <div class="book-card">
      <div class="book-image">
        <img src="${book.image}" alt="${book.title}" />
      </div>
      <div class="book-info">
        <div class="book-title">${book.title}</div>
        <div class="book-author">by ${book.author}</div>
        <div class="book-price">$${book.price.toFixed(2)}</div>
        <button class="btn btn-primary" onclick="addToCart(${
          book.id
        })">Add to Cart</button>
      </div>
    </div>
  `;
}

// Add to cart
function addToCart(bookId) {
  const book = books.find((b) => b.id === bookId);
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if book already in cart
  const existingItem = cart.find((item) => item.id === bookId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${book.title} added to cart!`);
}

// Display cart items - FIXED VERSION
function displayCartItems() {
  const cartItemsContainer = document.getElementById("cart-items");
  const emptyCart = document.getElementById("empty-cart");
  const cartSummary = document.getElementById("cart-summary");

  if (!cartItemsContainer) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Fix: Properly handle empty vs non-empty cart
  if (cart.length === 0) {
    cartItemsContainer.style.display = "none";
    emptyCart.style.display = "flex";
    cartSummary.style.display = "none";
    return;
  }

  // Cart has items
  cartItemsContainer.style.display = "grid";
  emptyCart.style.display = "none";
  cartSummary.style.display = "block";

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
              <img src="${item.image}" alt="${item.title}" />
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-author">by ${item.author}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${
                      item.id
                    }, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${
                      item.id
                    }, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${
                  item.id
                })">Remove</button>
            </div>
        </div>
    `
    )
    .join("");

  updateCartSummary(cart);
}

// Update quantity
function updateQuantity(bookId, change) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((item) => item.id === bookId);

  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCartItems();
  }
}

// Remove from cart
function removeFromCart(bookId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => item.id !== bookId);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCartItems();
}

// Update cart summary
function updateCartSummary(cart) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("tax").textContent = `$${tax.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

// Checkout
function checkout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(
    "Thank you for your purchase! Your order has been placed successfully."
  );
  localStorage.removeItem("cart");
  window.location.href = "catalogue.html";
}

// Search functionality
function setupSearchListener() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = books.filter(
      (book) =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );
    displayAllBooks(filtered);
  });
}

// ===== RESPONSIVE NAVBAR TOGGLE =====
document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.createElement("i");
  menuIcon.className = "ri-menu-line menu-icon";
  const navContainer = document.querySelector(".nav-container");
  navContainer.appendChild(menuIcon);

  const navLinks = document.querySelector(".nav-links");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

// INITIALIZATION

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  updateAuthUI();
  displayFeaturedBooks();
  displayAllBooks();
  displayCartItems();
  setupSearchListener();
});
