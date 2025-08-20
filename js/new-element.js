const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const categoryParam = urlParams.get("cat");

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const itemTypeInput = document.getElementById("item-type");
const imgInput = document.getElementById("img");
const imgContainer = document.getElementById("img-container");
const categoriesInput = document.getElementById("categories");
const ratingInput = document.getElementById("rating");
const enteredRating = document.getElementById("entered-rating");

const submitBtn = document.getElementById("submit-btn");
const testImgBtn = document.getElementById("test-image-btn");
const categoryAddBtn = document.getElementById("category-add-btn");
const clearCatBtn = document.getElementById("clear-cat-btn");

const categoryResult = document.getElementById("category-result");
const categoriesDataList = document.querySelectorAll(
  "#categories-list > option"
);
const categoriesAvailable = [];
let categoriesSelected = [];

class Item {
  constructor(title, author, itemType, img, categories, rating) {
    this.title = title;
    this.author = author;
    this.itemType = itemType;
    this.img = img;
    this.categories = categories;
    this.rating = rating;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Setting automatic item type
  itemTypeInput.value = categoryParam;

  // Filling categoriesAvailable array
  categoriesDataList.forEach((cat) => {
    categoriesAvailable.push(cat.value.toLowerCase());
  });

  // Setting automatic rating span
  enteredRating.textContent = ratingInput.value;
  ratingInput.oninput = function () {
    enteredRating.textContent = this.value;
  };
});

const canAddCategory = (input) => {
  return (
    ![...categoryResult.querySelectorAll("span")].some((cat) => {
      return cat.textContent.toLowerCase() === input.toLowerCase();
    }) &&
    categoriesAvailable.some((cat) => {
      return cat === input.toLowerCase();
    })
  );
};

const showCategory = () => {
  const categoryInput = categoriesInput.value;
  if (categoryInput === "") {
    alert("Please enter a category/genre");
    return;
  }

  if (canAddCategory(categoryInput.toLowerCase())) {
    categoryResult.innerHTML += `<span>${categoryInput}</span>`;
    categoriesSelected.push(categoryInput);
    clearCatBtn.style.display = "block";
    categoriesInput.value = '';
  }
};

const renderImage = () => {
  if (imgInput.value === "") {
    alert("Please enter an image URL");
    return;
  }
  imgContainer.innerHTML = `<img src="${imgInput.value}" alt="Try again" />`;
};

const typeToStorageKey = {
  movie: "movies",
  series: "series",
  book: "books",
  videogame: "videogames",
};

const clearCategories = () => {
  categoryResult.innerHTML = "";
  categoriesSelected = [];
  clearCatBtn.style.display = "none";
};

const resetForm = () => {
  titleInput.value = "";
  authorInput.value = "";
  itemTypeInput.value = "";
  imgInput.value = "";
  clearCategories();
  ratingInput.value = 1;
  enteredRating.textContent = "1";
};

clearCatBtn.addEventListener("click", clearCategories);

categoryAddBtn.addEventListener("click", showCategory);
categoriesInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    showCategory();
  }
});

testImgBtn.addEventListener("click", renderImage);
imgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    renderImage();
  }
});

submitBtn.addEventListener("click", () => {
  if (titleInput.value && authorInput.value && imgInput.value) {
    if (confirm("Are you sure you want to submit this?")) {
      const newItemTitle = titleInput.value;
      const newItemAuthor = authorInput.value;
      const newItemType = itemTypeInput.value;
      const newItemImg = imgInput.value;
      const newItemCategories =
        categoriesSelected.length > 0 ? categoriesSelected : ["Other"];
      const newItemRating = ratingInput.value;

      const newItem = new Item(
        newItemTitle,
        newItemAuthor,
        newItemType,
        newItemImg,
        newItemCategories,
        newItemRating
      );

      const storageKey = typeToStorageKey[newItemType];
      if (storageKey) {
        const localData = localStorage.getItem(storageKey);
        const parsedData = JSON.parse(localData) ?? [];
        parsedData.push(newItem);
        localStorage.setItem(storageKey, JSON.stringify(parsedData));
        resetForm();
        alert(`New ${newItemType} added!`);
        window.location.href = `${storageKey}.html`;
      } else {
        console.warn("Unknown item type: ", newItemType);
      }
    }
  } else {
    alert("There still are some field you need to fill");
  }
});
