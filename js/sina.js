// header

document.addEventListener("DOMContentLoaded", function () {
  const userIcon = document.getElementById("userIcon");
  const mobileUserIcon = document.getElementById("mobileUserIcon");
  const authModal = document.getElementById("authModal");
  const loginPage = document.getElementById("loginPage");
  const signupPage = document.getElementById("signupPage");
  const forgotPasswordPage = document.getElementById("forgotPasswordPage");

  const openSignupBtn = document.getElementById("openSignupBtn");
  const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
  const backToLogin1 = document.getElementById("backToLogin1");
  const backToLogin2 = document.getElementById("backToLogin2");

  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebarMenu");
  const overlay = document.getElementById("sidebarOverlay");
  const closeBtn = document.getElementById("closeSidebar");

  function showPage(page) {
    if (!loginPage || !signupPage || !forgotPasswordPage) return;

    loginPage.classList.add("d-none");
    signupPage.classList.add("d-none");
    forgotPasswordPage.classList.add("d-none");

    if (page === "login") loginPage.classList.remove("d-none");
    else if (page === "signup") signupPage.classList.remove("d-none");
    else if (page === "forgot") forgotPasswordPage.classList.remove("d-none");
  }

  if (userIcon) {
    userIcon.addEventListener("click", function (e) {
      e.stopPropagation();
      authModal.classList.remove("d-none");
      showPage("login");
    });
  }

  if (mobileUserIcon) {
    mobileUserIcon.addEventListener("click", function (e) {
      e.stopPropagation();
      authModal.classList.remove("d-none");
      showPage("login");
    });
  }

  if (openSignupBtn) openSignupBtn.addEventListener("click", () => showPage("signup"));
  if (forgotPasswordBtn) forgotPasswordBtn.addEventListener("click", () => showPage("forgot"));
  if (backToLogin1) backToLogin1.addEventListener("click", () => showPage("login"));
  if (backToLogin2) backToLogin2.addEventListener("click", () => showPage("login"));

  document.addEventListener("click", function (e) {
    if (
      authModal &&
      !authModal.contains(e.target) &&
      (!userIcon || !userIcon.contains(e.target)) &&
      (!mobileUserIcon || !mobileUserIcon.contains(e.target))
    ) {
      authModal.classList.add("d-none");
    }
  });

  if (menuToggle && sidebar && overlay) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.add("show");
      overlay.classList.add("show");
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        sidebar.classList.remove("show");
        overlay.classList.remove("show");
      });
    }

    overlay.addEventListener("click", function () {
      sidebar.classList.remove("show");
      overlay.classList.remove("show");
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const cartIcons = document.querySelectorAll(".fa-bag-shopping");
  const cartSidebar = document.getElementById("customCartSidebar");
  const cartOverlay = document.getElementById("customCartOverlay");
  const closeBtn = document.getElementById("closeCustomCartSidebar");

  cartIcons.forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.stopPropagation();
      cartSidebar.classList.add("show");
      cartOverlay.classList.add("show");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      cartSidebar.classList.remove("show");
      cartOverlay.classList.remove("show");
    });
  }

  if (cartOverlay) {
    cartOverlay.addEventListener("click", function () {
      cartSidebar.classList.remove("show");
      cartOverlay.classList.remove("show");
    });
  }
});

window.addEventListener("scroll", function () {
  const header = document.querySelector(".header-menu");

  if (window.innerWidth >= 992) {
    if (window.scrollY > 100) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  }
});
// end header
// por frosh tarin ha
$(document).ready(function () {
  $('.owl-porfrosh').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    rtl: true,
    responsive: {
      0: {
        items: 2
      },
      576: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 4
      },
      1200: { items: 5 }
    }
  });
});

// end por frosh tarin ha
// esans mardane
function toggleFooter(card) {
  card.classList.toggle('active');
}

$(document).ready(function () {
  if ($('.owl-men-carousel').length) {
    $('.owl-men-carousel').owlCarousel({
      rtl: true,
      loop: true,
      margin: 10,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 3000,
      responsive: {
        0: { items: 2 },
        576: { items: 2 },
        768: { items: 3 },
        992: { items: 4 },
        1200: { items: 4 }
      }
    });
  }
});
// end esans mardane
// brand ha
$('.brand-slider').owlCarousel({
  loop: true,
  margin: 10,
  rtl: true,
  autoplay: true,
  autoplayTimeout: 1000,
  autoplayHoverPause: true,
  dots: true,
  dotsEach: true,
  slideBy: 1,
  nav: false,
  responsive: {
    0: { items: 3 },
    600: { items: 3 },
    1000: { items: 5 }
  }
});

// end brand ha
// porfrosh ha
$(document).ready(function () {
  $(".owl-carousel.pishnahadi").owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    rtl: true,
    responsive: {
      0: { items: 2 },
      600: { items: 2 },
      1000: { items: 5 }
    }
  });
});
// end porfrosh ha