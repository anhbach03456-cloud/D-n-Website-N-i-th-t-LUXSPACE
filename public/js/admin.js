// Chức năng mở/đóng Modal Sản phẩm (Trang admin.html)
function openModal() {
    const modal = document.getElementById('modal-product');
    if (modal) modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('modal-product');
    if (modal) modal.style.display = 'none';
}

// Chức năng mở/đóng Modal Danh mục (Trang admin_danhmuc.html)
function openCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) modal.style.display = 'flex';
}

function closeCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) modal.style.display = 'none';
}

// Tìm kiếm danh mục (admin_danhmuc.html)
const categorySearch = document.getElementById('categorySearch');
if (categorySearch) {
    categorySearch.addEventListener('keyup', function() {
        let searchValue = this.value.toLowerCase();
        let tableRows = document.querySelectorAll('#categoryTableBody tr');
        tableRows.forEach(row => {
            let catName = row.querySelector('td:nth-child(3)').innerText.toLowerCase();
            row.style.display = catName.includes(searchValue) ? "" : "none";
        });
    });
}

// Tìm kiếm tài khoản (admin_taikhoan.html)
const userSearch = document.getElementById('userSearch');
if (userSearch) {
    userSearch.addEventListener('keyup', function() {
        let searchValue = this.value.toLowerCase();
        let rows = document.querySelectorAll('#userTableBody tr');
        rows.forEach(row => {
            let userName = row.querySelector('.user-cell span').innerText.toLowerCase();
            let userEmail = row.querySelector('td:nth-child(3)').innerText.toLowerCase();
            row.style.display = (userName.includes(searchValue) || userEmail.includes(searchValue)) ? "" : "none";
        });
    });
}

// Lọc vai trò tài khoản (admin_taikhoan.html)
const roleFilter = document.getElementById('roleFilter');
if (roleFilter) {
    roleFilter.addEventListener('change', function() {
        let filterValue = this.value;
        let rows = document.querySelectorAll('#userTableBody tr');
        rows.forEach(row => {
            let role = row.getAttribute('data-role');
            row.style.display = (filterValue === 'all' || filterValue === role) ? "" : "none";
        });
    });
}

// Xử lý Xóa chung cho các bảng
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-delete')) {
        if (confirm('Bạn có chắc chắn muốn thực hiện thao tác này?')) {
            e.target.closest('tr').remove();
        }
    }
});

// Đóng modal khi click ra ngoài
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}