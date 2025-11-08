const wrapper = document.querySelector(".wearwrapper");
const menuItems = document.querySelectorAll(".menuItem");

const Products = [
  {
    id: 1,
    title: "CAMILA SET",
    price: 50000,
    colors: [
      { code: "lemonGreen", img: "./Images/CAMILA SET.jpg" },
      { code: "burntOrange", img: "./Images/CAMILA SET.jpg" },
    ],
  },
  {
    id: 2,
    title: "CARGO PANT",
    price: 40000,
    colors: [
      { code: "beige", img: "./Images/Cargo pant.jpg" },
      { code: "black", img: "./Images/Cargo pant.jpg" },
    ],
  },
  {
    id: 3,
    title: "FRINGE SKIRT",
    price: 40000,
    colors: [
      { code: "green", img: "./Images/fringe skrit.jpg" },
      { code: "yellow", img: "./Images/fringe skrit.jpg" },
    ],
  },
  {
    id: 4,
    title: "MESH GOWN",
    price: 40000,
    colors: [
      { code: "black", img: "./Images/Mesh Gown.jpg" },
      { code: "brown", img: "./Images/Mesh Gown.jpg" },
    ],
  },
  {
    id: 5,
    title: "FLARE BUBU",
    price: 40000,
    colors: [
      { code: "blue", img: "./Images/Bubu gown.jpg" },
      { code: "black", img: "./Images/Bubu gown.jpg" },
    ],
  },
];

let choosenProduct = Products[0];

const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

// Change products when a menu item is clicked
menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    wrapper.style.transform = `translateX(${-100 * index}vw)`;

    choosenProduct = Products[index];
    currentProductTitle.textContent = choosenProduct.title;
    currentProductPrice.textContent = `₦${choosenProduct.price}`;
    currentProductImg.src = choosenProduct.colors[0].img;

    currentProductColors.forEach((color, i) => {
      color.style.backgroundColor = choosenProduct.colors[i].code;
    });
  });
});

// Change product image when color is clicked
currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    currentProductImg.src = choosenProduct.colors[index].img;
  });
});

// Change selected size style when clicked
currentProductSizes.forEach((size) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((s) => {
      s.style.backgroundColor = "white";
      s.style.color = "black";
    });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const close = document.querySelector(".close");

productButton.addEventListener("click", () => {
  payment.style.display= 'flex';
});

close.addEventListener("click", () => {
  payment.style.display = 'none';
});

