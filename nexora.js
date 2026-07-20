const header = document.querySelector(".header");
if (header) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 140) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

const button = document.querySelectorAll(".section_pages_div");
const saved = localStorage.getItem("active");

if (saved) {
  button.forEach((buttons) => {
    if (buttons.textContent === saved) {
      buttons.classList.add("active");
    } else {
      buttons.classList.remove("active");
    }
  });
}
button.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    button.forEach((btn) => {
      btn.classList.remove("active");
    });
    buttons.classList.add("active");
    localStorage.setItem("active", buttons.textContent);
  });
});

//Array for the product this is just a decoil for the webiste.
const items = [
  {
    id: 1,
    Image: "icon/product1-removebg-preview.png",
    name: "apple watch series 9",
    narrative: "GPS, 41mm, Starlink",
    rating: {
      rates: 53,
      Number: 45 / 10,
    },
    price: 399,
  },
  {
    id: 2,
    Image: "icon/product2-removebg-preview.png",
    name: "DJL mini 4 pro",
    narrative: "Drone with RC 2",
    rating: {
      rates: 300,
      Number: 40 / 10,
    },
    price: 750,
  },
  {
    id: 3,
    Image: "icon/product5-removebg-preview.png",
    narrative: "13-inch, 256gb SSD",
    name: "apple macBook air M2",
    rating: {
      rates: 75,
      Number: 47 / 10,
    },
    price: 1099,
  },
  {
    id: 4,
    Image: "icon/product6-removebg-preview.png",
    narrative: "Wirelesss pad",
    name: "poGaming pad",
    rating: {
      rates: 690,
      Number: 45 / 10,
    },
    price: 100,
  },
  {
    id: 5,
    Image: "icon/item5-removebg-preview.png",
    narrative: "24.2 MP CMOS",
    name: "NexusCam",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 650,
  },
  {
    id: 6,
    Image: "icon/item4-removebg-preview.png",
    narrative: "GPS, 41mm, Starlink",
    name: "samsung S23 ultra",
    rating: {
      rates: 300,
      Number: 46 / 10,
    },
    price: 1200,
  },
  {
    id: 7,
    Image: "icon/item7-removebg-preview.png",
    narrative:
      " The SanDisk Extreme Portable SSD fits your mobile lifestyle and accelerates every move. Tested and compatible with iPhone 15 Plus/Pro/Max so you can free up space on your smartphone.",
    name: "SanDisk Travel SSD",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 150,
  },
  {
    id: 8,
    Image: "icon/item8-removebg-preview.png",
    narrative:
      "Expand your workspace with this Honeywell 7-in-1 USB-C hub! Features 4K HDMI, multiple USB ports, SD/microSD card slots, and 100W Power Delivery. Perfect for laptops, tablets, and tech setups",
    name: "CLE USB 4 PORTS",
    rating: {
      rates: 300,
      Number: 40 / 10,
    },
    price: 150,
  },
  {
    id: 9,
    Image: "icon/item9-removebg-preview.png",
    narrative:
      " The SanDisk Extreme Portable SSD fits your mobile lifestyle and accelerates every move. Tested and compatible with iPhone 15 Plus/Pro/Max so you can free up space on your smartphone.",
    name: "SanDisk Travel SSD",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 150,
  },
  {
    id: 10,
    Image: "icon/item10-removebg-preview.png",
    narrative:
      "Expand your workspace with this Honeywell 7-in-1 USB-C hub! Features 4K HDMI, multiple USB ports, SD/microSD card slots, and 100W Power Delivery. Perfect for laptops, tablets, and tech setups",
    name: "CLE USB 4 PORTS",
    rating: {
      rates: 300,
      Number: 40 / 10,
    },
    price: 150,
  },
  {
    id: 11,
    Image: "icon/item11-removebg-preview.png",
    narrative:
      "Hybrid Active Noise Cancelling Headphones-SuperEQ S1 Bluetooth 5.0 Over Ear Wireless Wired Headset with Ambient Mode, 45H Playtime, Hi-Fi Deep Bass, Memory Foam Earpads for Travel Home Office (White)",
    name: "super GP",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 190.9,
  },
  {
    id: 12,
    Image: "icon/item12-removebg-preview.png",
    narrative: "GPS, 41mm, Starlink",
    name: "apple airpod",
    rating: {
      rates: 300,
      Number: 40 / 10,
    },
    price: 150,
  },
  {
    id: 13,
    Image: "icon/item13-removebg-preview.png",
    narrative:
      "Hybrid Active Noise Cancelling Headphones-SuperEQ S1 Bluetooth 5.0 Over Ear Wireless Wired Headset with Ambient Mode, 45H Playtime, Hi-Fi Deep Bass, Memory Foam Earpads for Travel Home Office (White)",
    name: "super GP",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 190.9,
  },
  {
    id: 14,
    Image: "icon/item14-removebg-preview.png",
    narrative:
      "Hybrid Active Noise Cancelling Headphones-SuperEQ S1 Bluetooth 5.0 Over Ear Wireless Wired Headset with Ambient Mode, 45H Playtime, Hi-Fi Deep Bass, Memory Foam Earpads for Travel Home Office (White)",
    name: "super GP",
    rating: {
      rates: 200,
      Number: 40 / 10,
    },
    price: 190.9,
  },
  {
    id: 15,
    Image: "icon/item16-removebg-preview.png",
    narrative: "GPS, 41mm, Starlink",
    name: "richmile",
    rating: {
      rates: 300,
      Number: 40 / 10,
    },
    price: 150,
  },
];
const itemperspace = 10;
let itemsHTML = "";
items.forEach((collection, index) => {
  itemsHTML += `

            <div class="setting_container_product style="margin-top: 300px" ">
            <div class="product-container_item">
              <div class="item_img_setting">
                <img class="item" src="${collection.Image}" alt="" />
              </div>
              <div class="name_item">
                <p class="content_topic">${collection.name}</p>
                <p class="context-sub narrative_wrap"> ${collection.narrative}</p>
                 <p class="content_topic">$${collection.price.toFixed(2)}</p>
                <a style="font-weight: 500; font-size: 15px; color: black"
                  >⭐ ${collection.rating.Number.toFixed(1)} <span style="color: gray">(${collection.rating.rates})</span></a
                >
                <div class="add_price translate">
                
                  <button class="add_to_cart" data-cart-id="${collection.id}">
                  <div><img class="cart_img" src="icon/cart-large-minimalistic-svgrepo-com-removebg-preview.png" alt="shopping"/> </div>
                  <p class="content_topic" style ="color:white"  >add product </p></button>
                </div>
                <button class="fava_setting translate" data-product-id="${collection.id}"><img class="icon_menu2" src="icon/favourite-svgrepo-com.svg" alt=""></button>
              </div>
            </div>
          </div>

    `;
  itemsHTML += `</div>`;
  if (index === 9 && items.length > 10) {
    itemsHTML += `
    <div id="card_setting">
                <div class="card_minimal items_product">
                  <div class="content_mini_setting">
                    <div class="card_title">Mega tech sale</div>
                    <div style="color:#a855f7;font-family:roboto;font-weight:600;font-size:25px"> UP to 40% off </div>
                    <div class="card_sub">Limited time on offer selected deals</div>
                    <div><button class="explore_button">Shop Deals →</button></div>
                  </div>
                </div>

                <div class="card_minimal2 card_minimal items_product">
                  <div class="content_mini_setting">
                    <div class="card_title">Student Discount</div>
                    <div > 10% extra off </div>
                    <div class="card_sub">Verify your student status and get extra discount.</div>
                    <div><button class="explore_button">Verify Now →</button></div>
                  </div>
                </div>
              </div>
             
      </div>
  `;
  }
});

const productContainer = document.querySelector(".container_product");
if (productContainer) {
  productContainer.innerHTML = itemsHTML;
}

//greetings to
const now = new Date();
const hours = now.getHours();

// Define time periods
let timeOfDay;

if (hours >= 5 && hours < 12) {
  timeOfDay = "Good Morning!👋";
} else if (hours >= 12 && hours < 17) {
  timeOfDay = "Good Afternoon!👋.";
} else if (hours >= 17 && hours < 23) {
  timeOfDay = "Good Evening!👋.";
} else {
  timeOfDay = "Welcome to Night Market!👋.";
}
const greetingsElemnt = document.querySelector(".gesture_greeting");
if (greetingsElemnt) {
  greetingsElemnt.innerHTML = timeOfDay;
}

//slider for the product
document.querySelectorAll(".setting_container").forEach((slider) => {
  let currentIndex = 0;
  const items = slider.querySelectorAll(".container_sliders");
  const totalItems = items.length;

  // Hide all slides except first
  items.forEach((item, index) => {
    if (index === 0) {
      item.classList.add("slides--selected");
    } else {
      item.classList.remove("slides--selected");
    }
  });

  // Create dot navigation
  const buttonHTML = Array.from(
    items,
    () => `<span class="carousel__button"></span>`,
  ).join("");

  slider.insertAdjacentHTML(
    "beforeend",
    `<div class="carousel__nav">${buttonHTML}</div>`,
  );

  const buttons = slider.querySelectorAll(".carousel__button");

  function updateCarousel(index) {
    // Update slides
    items.forEach((item, i) => {
      if (i === index) {
        item.classList.add("slides--selected");
        item.style.display = "flex"; // Show selected
      } else {
        item.classList.remove("slides--selected");
        item.style.display = "none"; // Hide others
      }
    });

    // Update buttons
    buttons.forEach((button, i) => {
      if (i === index) {
        button.classList.add("carousel__button--selected");
      } else {
        button.classList.remove("carousel__button--selected");
      }
    });
  }

  // Dot button listeners
  buttons.forEach((button, i) => {
    button.addEventListener("click", () => {
      currentIndex = i;
      updateCarousel(currentIndex);
    });
  });

  // Auto-advance every 5 seconds
  let autoPlay = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalItems;
    updateCarousel(currentIndex);
  }, 5000);

  // Pause on hover
  slider.addEventListener("mouseenter", () => {
    clearInterval(autoPlay);
  });

  slider.addEventListener("mouseleave", () => {
    autoPlay = setInterval(() => {
      currentIndex = (currentIndex + 1) % totalItems;
      updateCarousel(currentIndex);
    }, 10000);
  });

  // Initialize
  updateCarousel(currentIndex);
});

// Favorite icon changing the color

// Get all favorite buttons and add listeners
document.querySelectorAll(".fava_setting").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    const image = this.querySelector(".icon_menu2");

    if (image.src.includes("favourite-svgrepo-com.svg")) {
      image.src = "icon/blue-heart-svgrepo-coom.jpg";
      this.classList.add("is-favorite");
    } else {
      image.src = "icon/favourite-svgrepo-com.svg";
      this.classList.remove("is-favorite");
    }
    const productId = this.dataset.productId;

    let product = items.find((item) => item.id == productId);
    if (!product) return;

    const favorite = JSON.parse(localStorage.getItem("favorite")) || [];

    const existingIndex = favorite.findIndex((item) => item.id == productId);

    if (existingIndex !== -1) {
      favorite.splice(existingIndex, 1);
    } else {
      favorite.push({
        id: product.id,
        name: product.name,
        narratives: product.narrative,
        Image: product.Image,
        price: product.price,
        rate: product.rating.rates,
        number: product.rating.Number,
      });

      count_item();
    }
    let favoriteJSON = JSON.stringify(favorite);
    localStorage.setItem("favorite", favoriteJSON);
    localStorage.setItem("count", favorite.length);

    count_item();
    display_fav();
  });
});

function display_fav() {
  const favorite = JSON.parse(localStorage.getItem("favorite")) || [];
  const displayFAvorite = document.getElementById("favorite_section");

  let favoriteHTML = "";
  favorite.forEach((item) => {
    favoriteHTML += `
        <div class="setting_container_product"   >
            <div class="product-container_item">
              <div class="item_img_setting">
                <img class="item" src="${item.Image}" alt="" />
              </div>
              <div class="name_item">
                <p class="content_topic">${item.name}</p>
                <p class="context-sub narrative_wrap"> ${item.narratives || ""}</p> 
                 <p class="content_topic" style="color: #4f46e5;font-weight:900">$${item.price.toFixed(2)}</p>
                <a style="font-weight: 500; font-size: 15px; color: black"
                  >⭐ ${item.number} <span style="color: gray">(${item.rate})</span></a
                >
                <div class="price_add" >
                
                  <button class=" cart_array_style translate">
                  <div><img class="cart_img" src="icon/cart-large-minimalistic-svgrepo-com.svg" alt="shopping"/> </div>
                  <button class="translate" style="padding: 5px 25px;background: #4f46e5; border: none; border-radius: 5px; cursor: pointer:color: white; font-size: 15px; font-family: roboto; font-weight: 600; text-transform: capitalize; ">
                  <p class="content_topic" style ="color:white">Buy Now </p></button>
                </div>
                <button class="fava_setting translate" ><img class="icon_menu2" src="icon/favourite-svgrepo-com.svg" alt=""></button>
              </div>
            </div>
          </div>
        `;
  });


  if (favorite.length === 0) {
    displayFAvorite.innerHTML += `<div> No Product is added yet</div>`;
    return;
  }
  if (displayFAvorite) {
    displayFAvorite.innerHTML = favoriteHTML;
  }
}
display_fav();
function count_item() {
  const count = localStorage.getItem("count") || "0";
  const display_count = document.querySelector(".item_amount_fava");
  if (display_count) {
    display_count.innerHTML = count;
  }
  // console.log(count_item());
}
count_item();

//ADDING PRODUCT TO THE CART----|
document.querySelectorAll(".add_to_cart").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const cartID = this.dataset.cartId;
    console.log(cartID);
    let cart = items.find((item) => item.id == cartID);

    cartProduct = JSON.parse(localStorage.getItem("cartProduct")) || [];
    existingItem = cartProduct.findIndex((item) => item.id == cartID);

    if (existingItem !== -1) {
      cartProduct.splice(existingItem, 1);
    } else {
      cartProduct.push({
        id: cart.id,
        name: cart.name,
        narratives: cart.narrative,
        Image: cart.Image,
        price: cart.price,
        rate: cart.rating.rates,
        number: cart.rating.Number,
      });
    }
    let cartJSON = JSON.stringify(cartProduct);
    localStorage.setItem("cartProduct", cartJSON);
    localStorage.setItem("cart", cartProduct.length);

displayCartNum();

   
  });
});

function displayCartNum() {
  const cartNum = localStorage.getItem("cart") || "0";
  const cartDom = document.querySelector('.number')
  console.log(cartNum)
  if (cartDom) {
    cartDom.innerHTML= cartNum
  }
}
displayCartNum()