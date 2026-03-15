// ===== Sous-menus au clic =====
const menuParents = document.querySelectorAll('.menu ul li > a');

menuParents.forEach(parent => {
    parent.addEventListener('click', function(e) {
        e.preventDefault(); // empêche navigation parent

        const submenu = this.nextElementSibling;
        if(submenu) {
            // fermer les autres sous-menus ouverts
            document.querySelectorAll('.submenu').forEach(sm => {
                if(sm !== submenu) sm.style.display = 'none';
            });

            // toggle sous-menu actuel
            submenu.style.display = (submenu.style.display === 'flex') ? 'none' : 'flex';
        }
    });
});

// fermer sous-menus si clic à l'extérieur
document.addEventListener('click', function(e) {
    if(!e.target.closest('.menu')) {
        document.querySelectorAll('.submenu').forEach(sm => sm.style.display = 'none');
    }
});

// ===== Lightbox pour photos =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const clickableImgs = document.querySelectorAll('.photos img');
const closeBtn = document.querySelector('.lightbox .close');

clickableImgs.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) lightbox.style.display = 'none';
});