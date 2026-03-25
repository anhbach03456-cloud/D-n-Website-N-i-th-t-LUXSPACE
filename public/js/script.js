/**
 * CẤU HÌNH HỆ THỐNG
 * Thay vì dùng 'http://localhost:3000/products', ta dùng đường dẫn file nội bộ
 */
const PRODUCTS_JSON_URL = './db.json'; 
const PRODUCTS_PER_PAGE = 100; // Điều chỉnh số lượng hiển thị mỗi trang

let currentPage = 1;
let products = [];

/**
 * 1. LẤY DỮ LIỆU TỪ FILE JSON
 */
async function fetchProducts() {
    try {
        const response = await fetch(PRODUCTS_JSON_URL);
        if (!response.ok) throw new Error('Không thể tải dữ liệu từ file JSON');
        
        const data = await response.json();
        // Giả định cấu trúc file JSON là { "products": [...] }
        products = data.products || data; 

        // Tự động nhận diện trang để render hàm tương ứng
        initPage();
    } catch (error) {
        console.error('Lỗi Fetch:', error);
    }
}

function initPage() {
    renderProducts();        // Cho trang chủ (nếu có id productList)
    renderPagination();      // Cho trang chủ (nếu có id pagination)
    renderRelatedProducts(); // Cho trang chi tiết (nếu có id relatedProductList)
    updateCartTotal();       // Cho trang giỏ hàng (nếu có bảng cart)
}

/**
 * 2. HIỂN THỊ DANH SÁCH SẢN PHẨM (TRANG CHỦ)
 */
function renderProducts() {
    const productList = document.getElementById('productList');
    if (!productList) return;

    productList.innerHTML = '';
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    const paginatedProducts = products.slice(start, end);

    paginatedProducts.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badge">New</div>
                <div class="product-overlay">
                    <button onclick="location.href='detail.html?id=${product.id}'">Xem chi tiết</button>
                </div>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="category">${product.categoryName || 'Nội thất'}</p>
                <p class="price">${Number(product.price).toLocaleString('vi-VN')}đ</p>
            </div>`;
        productList.appendChild(div);
    });
}

/**
 * 3. PHÂN TRANG
 */
function renderPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination || products.length === 0) return;

    pagination.innerHTML = '';
    const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

    for (let i = 1; i <= totalPages; i++) {
        const pageLink = document.createElement('a');
        pageLink.href = '#';
        pageLink.textContent = i;
        if (i === currentPage) pageLink.classList.add('active');

        pageLink.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage = i;
            renderProducts();
            renderPagination();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        pagination.appendChild(pageLink);
    }
}

/**
 * 4. SẢN PHẨM LIÊN QUAN (TRANG CHI TIẾT)
 */
function renderRelatedProducts() {
    const relatedList = document.getElementById('relatedProductList');
    if (!relatedList) return;

    relatedList.innerHTML = '';
    // Lấy đại diện 4 sản phẩm đầu tiên làm sản phẩm liên quan
    const related = products.slice(0, 4);

    related.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button onclick="location.href='detail.html?id=${product.id}'">Xem chi tiết</button>
                </div>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="price">${Number(product.price).toLocaleString('vi-VN')}đ</p>
            </div>`;
        relatedList.appendChild(div);
    });
}

/**
 * 5. XỬ LÝ AUTH (LOGIN/REGISTER)
 */
function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.tab-btn');

    if (!loginForm || !registerForm) return;

    if (type === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        tabs[0]?.classList.add('active');
        tabs[1]?.classList.remove('active');
    } else {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        tabs[0]?.classList.remove('active');
        tabs[1]?.classList.add('active');
    }
}

const regForm = document.getElementById('register-form');
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        const pass = document.getElementById('reg-pass').value;
        const confirmPass = document.getElementById('reg-confirm').value;
        if (pass !== confirmPass) {
            e.preventDefault();
            alert("Mật khẩu xác nhận không khớp!");
        } else {
            alert("Đăng ký thành công!");
        }
    });
}

/**
 * 6. CHI TIẾT SẢN PHẨM (Tương tác UI)
 */
// Đổi ảnh chính khi click thumbnail
document.querySelectorAll('.thumb').forEach(thumb => {
    thumb.addEventListener('click', function() {
        const mainImg = document.getElementById('current-img');
        if (mainImg) mainImg.src = this.src;
        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Tăng giảm số lượng
const qtyInput = document.getElementById('qty-input');
if (qtyInput) {
    document.getElementById('plus')?.addEventListener('click', () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
    });
    document.getElementById('minus')?.addEventListener('click', () => {
        if (parseInt(qtyInput.value) > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
    });
}

/**
 * 7. GIỎ HÀNG (CART)
 */
function formatMoney(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

function updateCartTotal() {
    const cartItems = document.querySelectorAll('.cart-item');
    const subtotalEl = document.getElementById('subtotal-all');
    const totalEl = document.getElementById('total-final');
    if (!subtotalEl) return;

    let total = 0;
    cartItems.forEach(item => {
        const price = parseFloat(item.querySelector('.item-price')?.innerText.replace(/\D/g,'') || 0);
        const qty = parseInt(item.querySelector('.qty-input')?.value || 0);
        const subtotal = price * qty;
        
        const subtotalItemEl = item.querySelector('.item-subtotal');
        if (subtotalItemEl) subtotalItemEl.innerText = formatMoney(subtotal);
        total += subtotal;
    });

    subtotalEl.innerText = formatMoney(total);
    if (totalEl) totalEl.innerText = formatMoney(total);
}

// Sự kiện Click trong Giỏ hàng (Tăng/Giảm/Xóa)
document.addEventListener('click', function(e) {
    const target = e.target;
    if (target.classList.contains('plus') || target.classList.contains('minus') || target.classList.contains('remove-btn')) {
        const row = target.closest('tr') || target.closest('.cart-item');
        const input = row?.querySelector('.qty-input');

        if (target.classList.contains('plus')) input.value = parseInt(input.value) + 1;
        if (target.classList.contains('minus') && input.value > 1) input.value = parseInt(input.value) - 1;
        if (target.classList.contains('remove-btn')) {
            if (confirm('Xóa sản phẩm này?')) row.remove();
        }
        updateCartTotal();
    }
});

/**
 * 8. THANH TOÁN (CHECKOUT)
 */
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const method = document.querySelector('input[name="payment"]:checked')?.value;
        alert("Đặt hàng thành công! Phương thức: " + method.toUpperCase());
        window.location.href = "index.html";
    });
}

/**
 * 9. PROFILE & ORDERS
 */
function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.profile-menu li').forEach(l => l.classList.remove('active'));
    
    document.getElementById('tab-' + tabName)?.classList.add('active');
    event.currentTarget.classList.add('active');
}

// Lọc đơn hàng
document.querySelectorAll('.order-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.order-tabs .tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        document.querySelectorAll('.order-card').forEach(card => {
            const status = card.getAttribute('data-status');
            card.style.display = (filter === 'all' || filter === status) ? 'block' : 'none';
        });
    });
});

// KHỞI CHẠY KHI TẢI TRANG
fetchProducts();