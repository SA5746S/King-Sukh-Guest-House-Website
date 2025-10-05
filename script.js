// Footer year update
document.getElementById('footerYear').textContent = new Date().getFullYear();

// Quick booking form submission
document.getElementById('quick-book').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your availability is being checked.');
});

// Bootstrap form validation
(() => {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            } else {
                event.preventDefault()
                alert('Thank you! Your message has been sent.');
                form.reset();
            }
            form.classList.add('was-validated')
        }, false)
    })
})();

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = new bootstrap.Modal(document.getElementById('lightbox'));
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        lightboxImage.src = item.src;
        lightboxCaption.textContent = item.dataset.description || '';
        lightbox.show();
    });
});