// chọn các phần tử trên trang
const search = document.querySelector(".search");
const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
// lắng nghe sự kiện click trên nút button
btn.addEventListener("click", () => {
  search.classList.toggle("active");
  input.focus();
});
