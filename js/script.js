// ==============================================
// GTG PERFUMES - INTERACTIVE FEATURES
// ==============================================

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initProductGallery();
  initProductOptions();
  initAccordion();
  initStatsCounter();
  initLazyLoading();
});

// ==============================================
// 1. MOBILE MENU TOGGLE
// ==============================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });

    // Close menu when clicking on a nav link
    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }
}

// ==============================================
// 2. PRODUCT GALLERY
// ==============================================
function initProductGallery() {
  const mainImage = document.getElementById("mainProductImage");
  const prevBtn = document.getElementById("prevImage");
  const nextBtn = document.getElementById("nextImage");
  const dots = document.querySelectorAll(".dot");
  const thumbnails = document.querySelectorAll(".thumbnail");

  if (!mainImage) return;

  // Image sources (update these paths to match your actual images)
  const images = [
    "assets/images/product-main.png",
    "assets/images/product-main.png",
    "assets/images/product-main.png",
    "assets/images/product-main.png",
  ];

  let currentIndex = 0;

  // Function to update the gallery
  function updateGallery(index) {
    // Update main image with fade effect
    mainImage.style.opacity = "0";

    setTimeout(() => {
      mainImage.src = images[index];
      mainImage.style.opacity = "1";
    }, 200);

    // Update dots
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });

    // Update thumbnails
    thumbnails.forEach((thumb, i) => {
      if (parseInt(thumb.dataset.index) === index) {
        thumb.classList.add("active");
      } else {
        thumb.classList.remove("active");
      }
    });

    currentIndex = index;
  }

  // Previous button
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      let newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = images.length - 1;
      updateGallery(newIndex);
    });
  }

  // Next button
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      let newIndex = (currentIndex + 1) % images.length;
      updateGallery(newIndex);
    });
  }

  // Dots navigation
  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const index = parseInt(this.dataset.index);
      updateGallery(index);
    });
  });

  // Thumbnails navigation
  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const index = parseInt(this.dataset.index);
      updateGallery(index);
    });
  });

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "ArrowRight") {
      nextBtn.click();
    }
  });
}

// ==============================================
// 3. PRODUCT OPTIONS & ADD TO CART
// ==============================================
function initProductOptions() {
  const purchaseTypeRadios = document.querySelectorAll(
    'input[name="purchase-type"]'
  );
  const singleDetails = document.getElementById("singleDetails");
  const doubleDetails = document.getElementById("doubleDetails");
  const addToCartBtn = document.getElementById("addToCartBtn");

  // All fragrance radios (both single and double)
  const singleFragranceRadios = document.querySelectorAll(
    'input[name="single-fragrance"]'
  );
  const doubleFragrance1Radios = document.querySelectorAll(
    'input[name="double-fragrance-1"]'
  );
  const doubleFragrance2Radios = document.querySelectorAll(
    'input[name="double-fragrance-2"]'
  );

  // Handle subscription type change (Single vs Double)
  purchaseTypeRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      if (this.value === "single") {
        singleDetails.classList.add("active");
        doubleDetails.classList.remove("active");
      } else if (this.value === "double") {
        singleDetails.classList.remove("active");
        doubleDetails.classList.add("active");
      }
      updateAddToCartLink();
    });
  });

  // Handle fragrance selection changes
  singleFragranceRadios.forEach((radio) => {
    radio.addEventListener("change", updateAddToCartLink);
  });

  doubleFragrance1Radios.forEach((radio) => {
    radio.addEventListener("change", updateAddToCartLink);
  });

  doubleFragrance2Radios.forEach((radio) => {
    radio.addEventListener("change", updateAddToCartLink);
  });

  // Function to update the Add to Cart link based on selections
  function updateAddToCartLink() {
    const selectedPurchaseType = document.querySelector(
      'input[name="purchase-type"]:checked'
    );

    if (!selectedPurchaseType || !addToCartBtn) return;

    const purchaseType = selectedPurchaseType.value;
    let cartUrl = "https://gtgperfumes.com/cart?";

    if (purchaseType === "single") {
      const selectedFragrance = document.querySelector(
        'input[name="single-fragrance"]:checked'
      );
      const fragrance = selectedFragrance
        ? selectedFragrance.value
        : "original";

      // Single Subscription URL variations
      cartUrl += `type=single&fragrance=${fragrance}`;
    } else if (purchaseType === "double") {
      const selectedFragrance1 = document.querySelector(
        'input[name="double-fragrance-1"]:checked'
      );
      const selectedFragrance2 = document.querySelector(
        'input[name="double-fragrance-2"]:checked'
      );

      const fragrance1 = selectedFragrance1
        ? selectedFragrance1.value
        : "original";
      const fragrance2 = selectedFragrance2
        ? selectedFragrance2.value
        : "original";

      // Double Subscription URL variations
      cartUrl += `type=double&fragrance1=${fragrance1}&fragrance2=${fragrance2}`;
    }

    // Update the button href
    addToCartBtn.href = cartUrl;

    // Optional: Log for debugging (remove in production)
    console.log("Cart URL updated:", cartUrl);
  }

  // Initialize with default selection
  updateAddToCartLink();
}

// ==============================================
// 4. ACCORDION
// ==============================================
function initAccordion() {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const accordionItem = this.parentElement;
      const isActive = accordionItem.classList.contains("active");

      // Close all accordion items
      document.querySelectorAll(".accordion-item").forEach((item) => {
        item.classList.remove("active");
        const icon = item.querySelector(".accordion-icon");
        if (icon) icon.textContent = "+";
      });

      // If the clicked item wasn't active, open it
      if (!isActive) {
        accordionItem.classList.add("active");
        const icon = this.querySelector(".accordion-icon");
        if (icon) icon.textContent = "−";
      }
    });
  });
}

// ==============================================
// 5. STATS COUNTER ANIMATION
// ==============================================
function initStatsCounter() {
  const statElements = document.querySelectorAll(".stat-percentage");
  let hasAnimated = false;

  // Function to animate counting
  function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.round(current) + "%";
    }, stepDuration);
  }

  // Intersection Observer to trigger animation when in viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;

          statElements.forEach((stat) => {
            const target = parseInt(stat.dataset.target);
            animateCounter(stat, target);
          });

          // Disconnect observer after animation
          observer.disconnect();
        }
      });
    },
    {
      threshold: 0.5, // Trigger when 50% of the element is visible
    }
  );

  // Observe the stats section
  const statsSection = document.querySelector(".stats-section");
  if (statsSection) {
    observer.observe(statsSection);
  }
}

// ==============================================
// 6. LAZY LOADING IMAGES (BONUS)
// ==============================================
function initLazyLoading() {
  const lazyImages = document.querySelectorAll("img[data-src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => imageObserver.observe(img));
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    lazyImages.forEach((img) => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
  }
}

// ==============================================
// 7. SMOOTH SCROLL FOR ANCHOR LINKS
// ==============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Only prevent default for actual section anchors, not just "#"
    if (href !== "#" && href !== "") {
      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// ==============================================
// 8. NEWSLETTER FORM VALIDATION
// ==============================================
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    if (email && validateEmail(email)) {
      // Here you would typically send the email to your server
      console.log("Newsletter subscription:", email);

      // Show success message
      alert("Thank you for subscribing to our newsletter!");
      emailInput.value = "";
    } else {
      alert("Please enter a valid email address.");
    }
  });
}

// Email validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ==============================================
// 9. ADD ACTIVE CLASS TO CURRENT NAV ITEM
// ==============================================
function setActiveNavItem() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-list a");

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });
}

setActiveNavItem();

// ==============================================
// 10. SCROLL TO TOP BUTTON (Optional Enhancement)
// ==============================================
function createScrollToTop() {
  const scrollBtn = document.createElement("button");
  scrollBtn.innerHTML = "↑";
  scrollBtn.className = "scroll-to-top";
  scrollBtn.setAttribute("aria-label", "Scroll to top");
  document.body.appendChild(scrollBtn);

  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }
  });

  // Scroll to top on click
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Uncomment to enable scroll-to-top button
// createScrollToTop();

// ==============================================
// 11. PERFORMANCE OPTIMIZATION
// ==============================================

// Debounce function for scroll/resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Handle window resize
const handleResize = debounce(() => {
  // Add any resize-specific logic here
  console.log("Window resized");
}, 250);

window.addEventListener("resize", handleResize);

// ==============================================
// 12. CONSOLE MESSAGE (OPTIONAL)
// ==============================================
console.log(
  "%c GTG Perfumes ",
  "background: #1a5f3f; color: white; padding: 8px 16px; font-size: 14px; font-weight: bold;"
);
console.log("Website powered by vanilla JavaScript");
console.log("All interactive features loaded successfully ✓");
