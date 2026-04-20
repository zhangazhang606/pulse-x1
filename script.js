const buyBtn = document.getElementById("buyBtn");
const buyTip = document.getElementById("buyTip");
const revealEls = document.querySelectorAll(".reveal");
const floatingBuybar = document.getElementById("floatingBuybar");
const floatingBuyBtn = document.getElementById("floatingBuyBtn");

// 购买按钮提示
buyBtn.addEventListener("click", function () {
  buyBtn.textContent = "提交中...";
  buyBtn.disabled = true;

  setTimeout(() => {
    buyTip.textContent = "已提交购买意向，我们会尽快与您联系。";
    buyBtn.textContent = "提交成功";
  }, 700);
});

// 底部悬浮按钮点击
floatingBuyBtn.addEventListener("click", function () {
  const buySection = document.getElementById("buy");
  buySection.scrollIntoView({ behavior: "smooth" });
});

// 滚动出现动画
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.88;

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();

    if (rect.top < triggerBottom) {
      el.classList.add("show");
    }
  });
}

// 控制底部购买条显示
function toggleFloatingBuybar() {
  const scrollY = window.scrollY;

  if (scrollY > 500) {
    floatingBuybar.classList.add("show");
  } else {
    floatingBuybar.classList.remove("show");
  }
}

window.addEventListener("scroll", function () {
  revealOnScroll();
  toggleFloatingBuybar();
});

window.addEventListener("load", function () {
  revealOnScroll();
  toggleFloatingBuybar();
});
const navLinks = document.querySelectorAll(".top-link");
const sections = document.querySelectorAll("#features, #design, #specs, #reviews, #buy");

function updateActiveNav() {
  let currentId = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 140 && rect.bottom >= 140) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);