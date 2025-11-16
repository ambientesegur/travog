(function() {
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let carouselItems = [];
    let thumbnails = [];

    function showImage(index) {
        if (carouselItems.length === 0) return;
        
        currentIndex = index;
        
        carouselItems.forEach((item, idx) => {
            if (idx === currentIndex) {
                item.classList.add('is-selected');
                item.style.display = '';
            } else {
                item.classList.remove('is-selected');
            }
        });

        thumbnails.forEach((thumb, idx) => {
            if (idx === currentIndex) {
                thumb.classList.add('is-nav-selected');
            } else {
                thumb.classList.remove('is-nav-selected');
            }
        });
    }

    function nextImage() {
        if (carouselItems.length === 0) return;
        currentIndex = (currentIndex + 1) % carouselItems.length;
        showImage(currentIndex);
    }

    function prevImage() {
        if (carouselItems.length === 0) return;
        currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        showImage(currentIndex);
    }

    function handleTouchStart(e) {
        startX = e.touches[0].clientX;
        isDragging = true;
    }

    function handleTouchMove(e) {
        if (!isDragging) return;
    }

    function handleTouchEnd(e) {
        if (!isDragging) return;
        isDragging = false;

        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
    }

    function handleMouseStart(e) {
        startX = e.clientX;
        isDragging = true;
    }

    function handleMouseEnd(e) {
        if (!isDragging) return;
        isDragging = false;

        const endX = e.clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
    }

    function init() {
        carouselItems = Array.from(document.querySelectorAll('.product-gallery__carousel-item'));
        thumbnails = Array.from(document.querySelectorAll('.product-gallery__thumbnail'));

        if (carouselItems.length === 0) return;

        thumbnails.forEach((thumb, index) => {
            thumb.style.cursor = 'pointer';
            thumb.addEventListener('click', (e) => {
                e.preventDefault();
                showImage(index);
            });
        });

        const carousel = document.querySelector('.product-gallery__carousel');
        if (carousel) {
            carousel.addEventListener('touchstart', handleTouchStart);
            carousel.addEventListener('touchend', handleTouchEnd);
            
            carousel.addEventListener('mousedown', handleMouseStart);
            carousel.addEventListener('mouseup', handleMouseEnd);
            
            carousel.style.cursor = 'grab';
            carousel.style.userSelect = 'none';
        }

        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevImage();
            }
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextImage();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
