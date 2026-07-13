// ===== Slideshow Functionality =====
let currentSlideIndex = 1;
let slideAutoPlayTimer;

function showSlides(n) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  if (n > slides.length) {
    currentSlideIndex = 1;
  }
  if (n < 1) {
    currentSlideIndex = slides.length;
  }

  slides.forEach((slide) => {
    slide.classList.remove("active");
  });
  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  if (slides[currentSlideIndex - 1]) {
    slides[currentSlideIndex - 1].classList.add("active");
  }
  if (dots[currentSlideIndex - 1]) {
    dots[currentSlideIndex - 1].classList.add("active");
  }
}

function changeSlide(n) {
  clearTimeout(slideAutoPlayTimer);
  showSlides((currentSlideIndex += n));
  autoPlaySlides();
}

function currentSlide(n) {
  clearTimeout(slideAutoPlayTimer);
  showSlides((currentSlideIndex = n + 1));
  autoPlaySlides();
}

function autoPlaySlides() {
  slideAutoPlayTimer = setTimeout(() => {
    currentSlideIndex++;
    showSlides(currentSlideIndex);
    autoPlaySlides();
  }, 5000); // Change slide every 5 seconds
}

// Initialize slideshow
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelectorAll(".slide").length > 0) {
    showSlides(currentSlideIndex);
    autoPlaySlides();
  }
});

// ===== Hamburger Menu Toggle =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

// ===== Category Filter =====
function filterProducts(category) {
  const products = document.querySelectorAll(".product-card");
  const buttons = document.querySelectorAll(".filter-btn");

  // Update active button
  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Show/hide products
  products.forEach((product) => {
    if (category === "all") {
      product.classList.add("show");
    } else if (product.dataset.category === category) {
      product.classList.add("show");
    } else {
      product.classList.remove("show");
    }
  });
}

// Initialize products visibility on category page
document.addEventListener("DOMContentLoaded", () => {
  const products = document.querySelectorAll(".product-card");
  if (products.length > 0) {
    products.forEach((product) => {
      product.classList.add("show");
    });
  }
});

// ===== Add to Cart Functionality =====
document.querySelectorAll(".btn-secondary").forEach((button) => {
  button.addEventListener("click", function () {
    const productCard = this.closest(".product-card");
    const productName = productCard.querySelector("h3").textContent;
    const productPrice = productCard.querySelector(".price").textContent;

    // Show notification
    showNotification(`${productName} added to cart!`);

    // Add animation
    this.textContent = "Added!";
    this.style.background = "#27ae60";
    setTimeout(() => {
      this.textContent = "Add to Cart";
      this.style.background = "";
    }, 2000);
  });
});

// ===== Notification Function =====
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ===== Contact Form Submission =====
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    const formMessage = document.getElementById("formMessage");

    // Validate form
    if (name && email && subject && message) {
      // Simulate form submission
      formMessage.textContent =
        "Thank you for your message! We'll get back to you soon.";
      formMessage.classList.add("success");
      formMessage.classList.remove("error");

      // Reset form
      contactForm.reset();

      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.classList.remove("success");
      }, 5000);
    } else {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.classList.add("error");
      formMessage.classList.remove("success");
    }
  });
}

// ===== Login Form Submission =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const loginMessage = document.getElementById("loginMessage");

    // Validate login
    if (username && password) {
      // Simulate login
      if (password.length >= 6) {
        loginMessage.textContent = "Login successful! Redirecting...";
        loginMessage.classList.add("success");
        loginMessage.classList.remove("error");

        // Simulate redirect
        setTimeout(() => {
          location.href = "index.html";
        }, 2000);
      } else {
        loginMessage.textContent = "Password must be at least 6 characters.";
        loginMessage.classList.add("error");
        loginMessage.classList.remove("success");
      }
    } else {
      loginMessage.textContent = "Please enter username and password.";
      loginMessage.classList.add("error");
      loginMessage.classList.remove("success");
    }
  });
}

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== CSS Animations =====
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ===== Page Load Animation =====
window.addEventListener("load", () => {
  document.body.style.animation = "fadeIn 0.5s ease-out";
});

// ===== Active Link Indicator =====
function setActiveLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", setActiveLink);

// ===== Dark Mode Toggle (Optional) =====
const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark-mode"),
  );
};

// Check for saved dark mode preference
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}

// ===== Search Functionality (Bonus) =====
function searchProducts(query) {
  const products = document.querySelectorAll(".product-card");
  const lowerQuery = query.toLowerCase();

  products.forEach((product) => {
    const productName = product.querySelector("h3").textContent.toLowerCase();
    if (productName.includes(lowerQuery)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

// ===== Social Login Buttons =====
document.querySelectorAll(".social-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    const platform = this.classList.contains("facebook")
      ? "Facebook"
      : "Google";
    alert(`Login with ${platform} would be implemented here.`);
  });
});

// ===== Cart Counter (Bonus) =====
let cartCount = 0;

function updateCartCount() {
  cartCount++;
  // You can display this in the navbar
  console.log(`Items in cart: ${cartCount}`);
}

// ===== Print Function for Orders (Bonus) =====
function printOrder(orderId) {
  const printWindow = window.open("", "", "height=400,width=600");
  printWindow.document.write("<h1>Order Receipt</h1>");
  printWindow.document.write(`<p>Order ID: ${orderId}</p>`);
  printWindow.document.write("<p>Thank you for your purchase!</p>");
  printWindow.print();
  printWindow.close();
}

console.log("ShopHub website loaded successfully!");
