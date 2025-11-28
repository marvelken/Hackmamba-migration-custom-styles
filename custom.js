// Dynamic styling for Mintlify paragraph elements
function applyTextStyling() {
  // Get all span elements with data-as="p"
  const paragraphs = document.querySelectorAll('span[data-as="p"]');

  // Get ul elements
  const ulElements = document.querySelectorAll("ul");

  // Get descriptions elements
  const description = document.querySelectorAll("p");

  // Get descriptions elements
  const tableText = document.querySelectorAll("tr");

  // Get accordion elements
  const accordions = document.querySelectorAll(".accordion-group");

  // Get mdx-content elements
  const mdxContent = document.querySelectorAll(".mdx-content");

  // Check current theme using localStorage
  const isDark = localStorage.getItem("isDarkMode") === "dark";

  // Applied appropriate color with !important to match CSS
  paragraphs.forEach((p) => {
    // Skip homepage 
    if (window.location.pathname !== '/') {
      if (isDark) {
        p.style.setProperty("color", "#FFF", "important");
      } else {
        p.style.setProperty("color", "#000", "important");
      }
    }
  });
  
  // Applied appropriate color to ul elements
  ulElements.forEach((ul) => {
    if (isDark) {
      ul.style.setProperty("color", "#FFFFFF", "important");
    } else {
      ul.style.setProperty("color", "#000000", "important");
    }
  });


  // Applied appropriate color to table elements
  tableText.forEach((tables) => {
    if (isDark) {
      tables.style.setProperty("color", "#FFFFFF", "important");
    } else {
      tables.style.setProperty("color", "#000000", "important");
    }
  });


}


// Applied styling on page load
document.addEventListener("DOMContentLoaded", function() {
  applyTextStyling();

});

// Listen for localStorage changes (theme toggle)
window.addEventListener("storage", function (e) {
  if (e.key === "isDarkMode") {
    applyTextStyling();
  }
});

// Listening for clicks anywhere on the page (to catch theme toggle)
document.addEventListener("click", function () {
  setTimeout(applyTextStyling, 10);
});

// occasionally check for theme changes
setInterval(applyTextStyling, 50);

// MutationObserver to continuously watch for style changes
const styleObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (
      mutation.type === "attributes" &&
      (mutation.attributeName === "style" || mutation.attributeName === "class")
    ) {
      applyTextStyling();
    }
  });
});

// Start observing the entire document for style changes
styleObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["style", "class"],
  subtree: true,
});

// Also watch for new elements being added
const domObserver = new MutationObserver(() => {
  applyTextStyling();
});

domObserver.observe(document.body, {
  childList: true,
  subtree: true,
});
