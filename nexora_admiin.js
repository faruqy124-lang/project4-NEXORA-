let imageURL = null;
const img = document.querySelector(".drag_drop");
const fileInput = document.querySelector("#fileInput");
const dropArea = document.querySelector(".drag_drop_section"); // ← This was missing

img.addEventListener("click", () => {
  fileInput.click();
});

// File selected from explorer
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  console.log(file);

  if (file && file.type.startsWith("image/")) {
     imageURL = URL.createObjectURL(file);
     document.querySelector(".view").innerHTML =
      `<img src="${imageURL}" style="max-width: 300px;">`;
  }
});

// Allow dropping
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
});

// File dropped
dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  console.log(file);

  if (file && file.type.startsWith("image/")) {
    imageURL = URL.createObjectURL(file);
    
  }
});


let item = [];
function add_item() {
  itemList = "";
  for (let i = 0; i < item.length; i++) {
    const item_object = item[i];
    const { name,ranks,priced,infos, tasks, image } = item_object;
    itemList += `
        <div class="setting_container_product items_product">
            <div class="product-container_item">
              <img class="item view" src="${image || ""}" alt="" />
              <div class="name_item">
                <a href="">${name}</a>
                <a style="font-weight: 400; font-size: 15px; color: yellow"
                  >⭐ ${priced} <span style="color: gray">(${ranks})</span></a
                >
                <div class="add_price">
                  <a   href="">$${priced}</a>
                  <button>+</button>
                </div>
              </div>
            </div>
          </div>


     <button class="remove_item" data-index="${i}"> remove </button>`;
  }
  document.querySelector(".product").innerHTML = itemList;
  console.log(itemList);
}
add_item();

function input_id() {
  const input = document.getElementById("name_product-id");
  const name = input.value;
  
  const rank = document.querySelector(".ranking_product-id");
  const ranks = rank.value;

  const price = document.querySelector(".price_input-id");
  const priced = price.value;

  const info = document.querySelector(".product-info");
  const infos = info.value;

  const task = document.querySelector(".null-id");
  const tasks = task.value;

   item.push({
     name,
     ranks,
     priced,
     infos,
     tasks,
     image : imageURL,
   });
  
  input.value = "";
  rank.value = "";
  price.value = ""; 
  info.value = "";
  task.value = "";

  add_item();
}


// docunment.querySelector(".add_product_admin").addEventListener('click', () => {
//   input_id();
// })

document.querySelector(".product").addEventListener("click", (event) => {
  if (event.target.classList.contains("remove_item")) {
    const index = event.target.dataset.index;
    item.splice(index, 1);
    add_item();
  }
});