const path = window.location.pathname;
const fileWithExt = path.substring(path.lastIndexOf("/") + 1);
const fileName = fileWithExt.split(".")[0];

const itemsDiv = document.getElementById("items");
const noItemsParag = document.querySelector(".no-items");
const changeViewBtn = document.getElementById("change-view-btn");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-icon");

const items = [];
const categories = [];

const searchItem = () => {
  const query = searchInput.value.trim().toLowerCase();
  renderItems(items.filter((item) => item.title.toLowerCase().includes(query)));
};

const observer = new MutationObserver((mutationList) => {
  const categoriesToRender = [
    ...document.querySelectorAll(".cat-filter.filtering"),
  ].map((cat) => cat.textContent.trim());

  if (categoriesToRender.length > 0) {
    processFiltering(categoriesToRender);
  } else {
    renderItems(items);
  }
});

const observeCatFilters = () => {
  document.querySelectorAll(".cat-filter").forEach((filter) => {
    observer.observe(filter, { attributes: true });
  });
};

const addFilteringClasses = () => {
  document.querySelectorAll(".cat-filter").forEach((filter) => {
    filter.addEventListener("click", () => {
      filter.classList.toggle("filtering");
    });
  });
};

const renderCategories = () => {
  categories.sort().forEach((category) => {
    filters.innerHTML += `<span class="cat-filter">${category}</span>`;
  });
  addFilteringClasses();
  observeCatFilters();
};

const retrieveData = () => {
  const data = localStorage.getItem(fileName);
  const parsedData = JSON.parse(data) || [];
  items.push(...parsedData);

  const allCategories = [];
  items.forEach((item) => {
    item.categories.forEach((cat) => {
      allCategories.push(cat);
    });
  });
  categories.push(...[...new Set(allCategories)]);
  renderCategories();
};

const processFiltering = (filteredItems) => {
  renderItems(
    items.filter((item) => {
      return filteredItems.every((category) => {
        return item.categories.includes(category);
      });
    })
  );
};

const renderItems = (filteredItems) => {
  itemsDiv.innerHTML = "";
  filteredItems.forEach((item) => {
    const newItemHTML = `
      <div class="item">
          <button class="delete-btn">X</button>
          <img src="${item.img}" alt="${item.title}">  
          <div class="item-sum-container">
              <h3>${item.title}</h3>
              <p>By ${item.author}</p>
              <div class="rating">
                  <svg class="rating-star" width="20" height="20" viewBox="0 0 100 100">
                      <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
                  </svg>
                  <p>${item.rating}/10</p>
              </div>
          </div>   
      </div>`;
    itemsDiv.innerHTML += newItemHTML;
  });
};

const deleteItem = (index) => {
  if (confirm("Are you sure you want to delete this?")) {
    items.splice(index, 1);
    localStorage.setItem(fileName, JSON.stringify(items));
    location.reload();
  }
};

searchBtn.addEventListener("click", searchItem);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchItem();
  }
});

changeViewBtn.addEventListener("click", () => {
  itemsDiv.querySelectorAll(".item").forEach((div) => {
    div.classList.toggle("block-container");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  retrieveData();
  renderItems(items);
  itemsDiv.style.display = "flex";

  if (items.length == 0) {
    noItemsParag.style.display = "block";
  }

  const deleteBtns = document.querySelectorAll(".delete-btn");
  [...deleteBtns].forEach((btn, index) => {
    btn.addEventListener("click", () => deleteItem(index));
  });
});
