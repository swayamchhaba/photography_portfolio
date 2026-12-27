
const categoryToggle = document.getElementById("categoryToggle");
const categoryDropdown = document.getElementById("categoryDropdown");
const filterButtons = document.querySelectorAll(".filter-btn");
const photos = document.querySelectorAll(".photo");

// Open and close category menu
categoryToggle.addEventListener("click", () => {
  categoryDropdown.classList.toggle("show");
});

// Filter gallery
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    photos.forEach(photo => {
      if (
        selectedCategory === "all" ||
        photo.classList.contains(selectedCategory)
      ) {
        photo.classList.remove("hidden");
      } else {
        photo.classList.add("hidden");
      }
    });

    categoryDropdown.classList.remove("show");
  });
});

// Close dropdown when clicking outside
document.addEventListener("click", (event) => {
  if (!event.target.closest(".category-menu")) {
    categoryDropdown.classList.remove("show");
  }
});
