// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation (Hamburger Menu) ---
    const hamburgerButton = document.getElementById('hamburger-button');
    const navMenu = document.querySelector('.nav');

    if (hamburgerButton && navMenu) {
        hamburgerButton.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Optional: Change hamburger icon to an 'X'
            const icon = hamburgerButton.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- Sticky Header with Scrolled Effect ---
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- Before & After Image Slider ---
    const sliderContainer = document.getElementById('before-after-container');
    
    if (sliderContainer) {
        const afterImage = document.getElementById('after-image');
        const sliderHandle = document.getElementById('slider-handle');
        let isDragging = false;

        const startDrag = (e) => {
            isDragging = true;
            // Prevents text selection while dragging
            e.preventDefault();
        };

        const stopDrag = () => {
            isDragging = false;
        };

        const onDrag = (e) => {
            if (!isDragging) return;

            // Use touch or mouse position
            const clientX = e.clientX || e.touches[0].clientX;
            
            const rect = sliderContainer.getBoundingClientRect();
            let offsetX = clientX - rect.left;

            // Clamp the value between 0 and the container's width
            if (offsetX < 0) offsetX = 0;
            if (offsetX > rect.width) offsetX = rect.width;

            const percentage = (offsetX / rect.width) * 100;

            sliderHandle.style.left = `${percentage}%`;
            afterImage.style.width = `${percentage}%`;
        };

        // Mouse events
        sliderContainer.addEventListener('mousedown', startDrag);
        document.addEventListener('mouseup', stopDrag);
        document.addEventListener('mousemove', onDrag);

        // Touch events
        sliderContainer.addEventListener('touchstart', startDrag);
        document.addEventListener('touchend', stopDrag);
        document.addEventListener('touchmove', onDrag);
    }

});