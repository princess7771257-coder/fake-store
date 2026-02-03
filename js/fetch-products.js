function getProducts() {
    fetch('https://fakestoreapi.com/products')
        .then((response) => response.json())
        .then((data) => {
            if (!localStorage.getItem('products')) {
                localStorage.setItem('products', JSON.stringify(data));
            }
        });
}

getProducts();

const productsList = document.querySelector('#products');

const products = [];
const cart = [];

if (localStorage.getItem('products')) {
    const productsFromLS = JSON.parse(localStorage.getItem('products'));
    products.push(...productsFromLS);
    products.forEach((p) => {
        renderProducts(p);
    });
}

function renderProducts(product) {
    const productHTML = `
      <div class="lg:w-1/4 md:w-1/2 p-4 w-full relative group" id="${product.id}">
        <a class="block relative h-48 rounded overflow-hidden">
          <img alt="ecommerce" class="object-contain object-center w-full h-full block" src="${product.image}">
        </a>
        <div class="mt-4">
          <h3 class="text-gray-500 text-xs tracking-widest title-font mb-1 uppercase">${product.category}</h3>
          <h2 class="text-gray-900 title-font text-lg font-medium">${product.title}</h2>
          <p class="mt-1">$${product.price}</p>
        </div>
        <div class="hidden group-hover:flex items-center justify-center rounded rounded-xl absolute inset-0 bg-[rgb(0,0,0,.5)]">
          <button data-action="add-to-cart" class="flex text-white bg-purple-500 border-0 py-2 px-6 focus:outline-none hover:bg-purple-600 hover:cursor-pointer rounded">
            Добавить в корзину
          </button>
        </div>
      </div>
  `;
    productsList.insertAdjacentHTML('beforeend', productHTML);
}

productsList.addEventListener('click', (event) => {
    if (event.target.dataset.action !== 'add-to-cart') {
        return;
    }
    const productCard = event.target.closest('.group');
    const productId = productCard.id;
    fetch(`https://fakestoreapi.com/products/${productId}`)
        .then((response) => response.json())
        .then((p) => {
            console.log(p);
            const productInCartFound = cart.find((pr) => pr.id === p.id);

            if (productInCartFound) {
                productInCartFound.count += 1;
                saveCartToLS(cart);
            } else {
                cart.push({
                    id: p.id,
                    name: p.title,
                    price: p.price,
                    count: 1,
                    imgSrc: p.image,
                });
                saveCartToLS(cart);
            }
        });
});

function saveCartToLS(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

const cartItems = document.querySelector('#cart-items');

let cartItemsUpdateTimeout = null;
function updateCartItems() {
    // Ограничение частоты вызовов для предотвращения лишних вычислений при множественных изменениях
    if (cartItemsUpdateTimeout) clearTimeout(cartItemsUpdateTimeout);
    cartItemsUpdateTimeout = setTimeout(() => {
        const cartFromLS = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(...cartFromLS);
        let total = 0;
        cart.forEach((cartItem) => {
            let currentTotal = cartItem.count * cartItem.price;
            total += currentTotal;
            renderCartItems(cartItem);
        });
        cartItems.insertAdjacentHTML(
            'beforeend',
            `<div class="font-bold text-center text-3xl">${total.toFixed(2)} USD</div>`,
        );
    }, 50);
}

// Наблюдатель за изменениями в списке (добавление товаров)
// updateProgress будет запускаться каждый раз, когда что-то изменится.
const observer = new MutationObserver(updateCartItems);
// Настройка слежки: Метод .observe() указывает, за чем именно нужно следить и какие изменения нас интересуют.
observer.observe(productsList, {
    // Наблюдатель сработает, если в список добавят новые элементы или удалят старые ➕/➖.
    childList: true,
    // Слежка идет не только за самим списком, но и за всеми вложенными в него элементами на любом уровне глубины 🗂️.
    subtree: true,
});

// Первичная инициализация прогресса
updateCartItems();

function renderCartItems(cartItem) {
    const cartHTML = `
        <div class="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                <img alt="team" class="flex-shrink-0 rounded-lg w-16 object-cover object-center sm:mb-0 mb-4"
                  src="${cartItem.imgSrc}">
                <div class="flex-grow sm:px-8">
                  <h2 class="title-font font-medium text-lg text-gray-900 line-clamp-2">${cartItem.name}</h2>
                  <h3 class="text-gray-500">${cartItem.count} x ${cartItem.price}</h3>
                </div>
                <div class="w-16 h-16 text-right flex justify-end items-center font-bold">
                  ${cartItem.count * cartItem.price}
                </div>
        </div>
    `;

    cartItems.insertAdjacentHTML('afterbegin', cartHTML);
}
