function toggleMenu() {
    var nav = document.getElementById('nav');
    nav.classList.toggle('active');
}

var links = document.querySelectorAll('a[href^="#"]');

for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
        var nav = document.getElementById('nav');
        nav.classList.remove('active');
    });
}

function sendForm(e) {
    e.preventDefault();
    alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
    e.target.reset();
}