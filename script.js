const products = document.querySelectorAll('.product');
const bundleItemsContainer = document.querySelector('.bundle-items');
const discountEl = document.getElementById('discount');
const subtotalEl = document.getElementById('subtotal');
const progressBar = document.querySelector('.progress-bar');
const addToCartBtn = document.getElementById('add-to-cart');

let bundle = []
products.forEach((product, index) => {
    const btn = product.querySelector(".add-btn")
    btn.innerHTML = `Add to Bundle <i class="fa-solid fa-plus"></i>`

    btn.addEventListener('click', () => {
        //check if already added
        const existing = bundle.find(item => item.index === index);

        //if already added, then remove it
        if (existing) {
            removeItem(index);
        } else {
            const name = product.querySelector('.name').textContent;
            const price = parseFloat(product.querySelector('.price').textContent.replace('$', ''));
            const imgSrc = product.querySelector('img').src;

            bundle.push({ index, name, price, qty: 1, img: imgSrc });
            btn.classList.add('added');
            btn.textContent = 'Added to Bundle';
        }
        renderBundle();
    });
})


function renderBundle() {
    bundleItemsContainer.innerHTML = ""
    let subtotal = 0

    bundle.forEach(item => {
        subtotal += item.price * item.qty;
        const div = document.createElement('div');
        div.className = "bundle-item"
        div.innerHTML = `
            <div class="bundle-info">
                <img src="${item.img}" alt="${item.name}" />
                <div class="bundle-right">
                    <div class="details">
                        <span class="name">${item.name}</span>
                        <span class="price">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="controls">
                        <div class="qty-controls">
                            <button onclick="changeQty(${item.index}, -1)">−</button>
                            <span>${item.qty}</span>
                            <button onclick="changeQty(${item.index}, 1)">+</button>
                        </div>
                        <i class="fa-solid fa-trash" onclick="removeItem(${item.index})"></i>
                    </div>   
                </div>
                
            </div>
        `
        bundleItemsContainer.appendChild(div);
    })

    // Always fill remaining slots with skeletons
    const remainingSlots = Math.max(3 - bundle.length, 0);

    for (let i = 0; i < remainingSlots; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton';
        skeleton.innerHTML = `
            <div class="skeleton-image"></div>
            <div class="skeleton-text"></div>
        `;
        bundleItemsContainer.appendChild(skeleton);
    }

    updateSummary();
}

addToCartBtn.addEventListener("click", () => {
    if (bundle.length >= 3) {
        addToCartBtn.innerHTML = `Added to Cart`;
        addToCartBtn.disabled = true;
        addToCartBtn.classList.add('enabled');
        addToCartBtn.style.cursor = 'pointer';
    }
});

function updateSummary() {
    let subtotal = 0;
    bundle.forEach(item => subtotal += item.price * item.qty);
    let discount = bundle.length >= 3 ? subtotal * 0.3 : 0;

    discountEl.textContent = `-$${discount.toFixed(2)} (30%)`;
    subtotalEl.textContent = `$${(subtotal - discount).toFixed(2)}`;

    let progressPercent = Math.min((bundle.length / 3) * 100, 100);
    progressBar.style.width = progressPercent + '%';

    // Enable or disable button dynamically
    if (bundle.length >= 3 && !addToCartBtn.classList.contains('enabled')) {
        addToCartBtn.disabled = false;
        addToCartBtn.style.cursor = 'pointer';
    } else if (bundle.length < 3) {
        addToCartBtn.classList.remove('enabled');
        addToCartBtn.disabled = true;
        addToCartBtn.style.cursor = 'not-allowed';
        addToCartBtn.innerHTML = `Add 3 Items to Proceed <i class="fa-solid fa-arrow-right"></i>`;
    }
}

// Keep changeQty and removeItem outside as well
function changeQty(index, delta) {
    const item = bundle.find(i => i.index === index);
    if (item) {
        item.qty += delta;
        if (item.qty < 1) item.qty = 1;
        renderBundle();
    }
}

function removeItem(index) {
    bundle = bundle.filter(i => i.index !== index);
    const btn = document.querySelectorAll('.add-btn')[index];
    btn.classList.remove('added');
    btn.textContent = 'Add to Bundle';
    renderBundle();
}

