// Add to Collection functionality
document.addEventListener('DOMContentLoaded', function() {
    const addButtons = document.querySelectorAll('.add-to-collection');

    addButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;

            // Visual feedback
            const originalText = this.textContent;
            this.textContent = 'ADDED ✓';
            this.style.backgroundColor = '#000';
            this.style.color = '#fff';

            // Reset button after 2 seconds
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = 'transparent';
                this.style.color = '#000';
            }, 2000);

            // Log to console (in a real app, this would add to cart)
            console.log(`Added to collection: ${productTitle} - ${productPrice}`);
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Create placeholder images for demonstration
    createPlaceholderImages();
});

// Function to create placeholder images with brick/clay texture
function createPlaceholderImages() {
    const images = document.querySelectorAll('.product-image img');

    images.forEach((img, index) => {
        img.onerror = function() {
            // Create a canvas for placeholder
            const canvas = document.createElement('canvas');
            canvas.width = 400;
            canvas.height = 500;
            const ctx = canvas.getContext('2d');

            // Create gradient background
            const gradient = ctx.createLinearGradient(0, 0, 400, 500);
            const colors = [
                ['#c17855', '#8b5a3c'],
                ['#b87350', '#9a6644'],
                ['#a89080', '#8a7260'],
                ['#c98860', '#a66842']
            ];

            const colorSet = colors[index % colors.length];
            gradient.addColorStop(0, '#e8e8e8');
            gradient.addColorStop(0.5, colorSet[0]);
            gradient.addColorStop(1, colorSet[1]);

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 400, 500);

            // Add texture
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            for (let i = 0; i < 200; i++) {
                const x = Math.random() * 400;
                const y = Math.random() * 500;
                const size = Math.random() * 3;
                ctx.fillRect(x, y, size, size);
            }

            // Draw a simplified brick shape
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.fillRect(100, 150, 200, 250);

            // Add shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            ctx.fillRect(280, 200, 20, 200);

            // Replace image with canvas
            const dataURL = canvas.toDataURL();
            img.src = dataURL;
        };

        // Trigger error handler if image doesn't exist
        if (!img.complete || img.naturalHeight === 0) {
            img.onerror();
        }
    }
}

