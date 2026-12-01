const header__search = document.querySelector(".header__search");
const header__searchBox = document.querySelector(".header__searchBox");
const header__menu = document.querySelector(".header__menu");
const header__menuList = document.querySelector(".header__menuList");
const slider__list = document.querySelector(".slider__list");
const slider__item = document.querySelectorAll(".slider__item");
const slider__prev = document.querySelector(".slider__prev");
const slider__next = document.querySelector(".slider__next");
const dots = document.querySelectorAll(".slider__dots span");

//Click vào icon mở thanh tìm kiếm
header__search.addEventListener("click",function(){
    header__searchBox.classList.toggle("active");
})

//Click ra ngoài để đóng thanh tìm kiếm
document.addEventListener("click", function(event) {
    if (!header__searchBox.contains(event.target) && !header__search.contains(event.target)) {
        header__searchBox.classList.remove("active");
    }
});

//Click vào icon mở danh sách menu
header__menu.addEventListener("click", function() {
    header__menuList.classList.toggle("active");
});

// Click ra ngoài để đóng danh sách menu
document.addEventListener("click", function(event) {
    if (!header__menuList.contains(event.target) && !header__menu.contains(event.target)) {
        header__menuList.classList.remove("active");
    }
});

// Tổng số ảnh
const totalSlides = slider__item.length;

// Vị trí ảnh hiện tại
let currentIndex = 0;

// Hàm chuyển ảnh
function showSlide(index) {
    slider__list.style.transform = `translateX(-${index * 100 / totalSlides}%)`;
    dots.forEach(dot => {
        dot.classList.remove("active");
    });
    dots[index].classList.add("active");
}

// Nút ảnh trước
slider__prev.addEventListener("click", function() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }
    showSlide(currentIndex);
});

// Nút ảnh tiếp theo
slider__next.addEventListener("click", function() {
    currentIndex++;
    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }
    showSlide(currentIndex);
    });

// Click vào dấu chấm
dots.forEach((dot, index) => {
    dot.addEventListener("click", function() {
        currentIndex = index;
        showSlide(currentIndex);
    });
});

// Tự động chuyển ảnh sau 5 giây
setInterval(function() {
    currentIndex++;
    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }
    showSlide(currentIndex);
    }, 5000);
