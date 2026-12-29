// ===== منوی موبایل =====
// وقتی روی دکمه همبرگری کلیک می‌شه، منو باز و بسته می‌شه

var navToggle = document.getElementById('navToggle');
var navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', function () {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// وقتی روی یه لینک کلیک می‌شه، منوی موبایل بسته می‌شه
var navAnchors = document.querySelectorAll('.nav-links a');
for (var i = 0; i < navAnchors.length; i++) {
  navAnchors[i].addEventListener('click', function () {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
}

// ===== فرم تماس =====
// وقتی فرم ارسال می‌شه، فرم مخفی می‌شه و پیام موفقیت نشون داده می‌شه

var form = document.getElementById('contactForm');
var success = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // جلوگیری از رفرش صفحه
  form.style.display = 'none';
  success.classList.add('show');
});

// ===== انیمیشن اسکرول =====
// وقتی یه بخش هنگام اسکرول کردن وارد صفحه می‌شه، به صورت انیمیشنی ظاهر می‌شه

var revealElements = document.querySelectorAll('.reveal');

// IntersectionObserver به ما می‌گه کِی یه عنصر وارد صفحه نمایش می‌شه
var observer = new IntersectionObserver(
  function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('visible');
      }
    }
  },
  { threshold: 0.15 } // وقتی ۱۵٪ از عنصر دیده شد، انیمیشن اجرا می‌شه
);

for (var i = 0; i < revealElements.length; i++) {
  observer.observe(revealElements[i]);
}
