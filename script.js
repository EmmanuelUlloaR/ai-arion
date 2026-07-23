// Arion Dominicana Presentation Logic (Commercial Focus)

let currentSlide = 1;
const totalSlides = 7;

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial slide state
    updateSlideDisplay();
    
    // Add Keyboard Event Listener
    document.addEventListener('keydown', handleKeyDown);
});

// Keyboard Navigation
function handleKeyDown(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
    }
}

// Next Slide Action
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlideDisplay();
    }
}

// Previous Slide Action
function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlideDisplay();
    }
}

// Go to Specific Slide
function goToSlide(slideNum) {
    if (slideNum >= 1 && slideNum <= totalSlides) {
        currentSlide = slideNum;
        updateSlideDisplay();
    }
}

// Update DOM elements for the current slide
function updateSlideDisplay() {
    // 1. Update Slides Active States
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, idx) => {
        if (idx + 1 === currentSlide) {
            slide.classList.add('active');
            
            // Check slide theme attribute and toggle body class
            const theme = slide.getAttribute('data-theme');
            if (theme === 'dark') {
                document.body.classList.add('theme-dark');
            } else {
                document.body.classList.remove('theme-dark');
            }
        } else {
            slide.classList.remove('active');
        }
    });

    // 2. Update Counter
    const indicator = document.querySelector('.slide-indicator');
    if (indicator) {
        indicator.textContent = `${currentSlide} / ${totalSlides}`;
    }

    // 3. Update Dots
    const dots = document.querySelectorAll('.dot-indicator');
    dots.forEach((dot, idx) => {
        if (idx + 1 === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // 4. Update Progress Bar
    const progressBar = document.getElementById('footer-progress-bar');
    if (progressBar) {
        const percentage = ((currentSlide - 1) / (totalSlides - 1)) * 100;
        progressBar.style.width = `${percentage}%`;
    }

    // 5. Enable/Disable Navigation Buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) prevBtn.style.opacity = currentSlide === 1 ? '0.3' : '1';
    if (nextBtn) nextBtn.style.opacity = currentSlide === totalSlides ? '0.3' : '1';
}

// --- Slide 3: Interactive Inventory Simulator ---
function toggleSimulator(mode) {
    const btnTraditional = document.getElementById('sim-btn-traditional');
    const btnAI = document.getElementById('sim-btn-ai');
    const groupTraditional = document.getElementById('group-traditional-lines');
    const groupAI = document.getElementById('group-ai-lines');
    const captionText = document.getElementById('sim-caption-text');
    
    if (mode === 'traditional') {
        // Toggle buttons
        btnTraditional.classList.add('active');
        btnAI.classList.remove('active');
        
        // Toggle SVG groups
        groupTraditional.classList.remove('hidden');
        groupAI.classList.add('hidden');
        
        // Update caption
        captionText.textContent = "En el modelo tradicional, el punto de reorden es una línea fija. Durante un pico de demanda alta (temporada), el stock se agota antes de recibir el pedido del proveedor, ocasionando pérdidas de ventas.";
    } else if (mode === 'ai') {
        // Toggle buttons
        btnTraditional.classList.remove('active');
        btnAI.classList.add('active');
        
        // Toggle SVG groups
        groupTraditional.classList.add('hidden');
        groupAI.classList.remove('hidden');
        
        // Update caption
        captionText.textContent = "Con la optimización por IA, el punto de reorden se adapta dinámicamente. Al anticipar la temporada de alta demanda, la IA adelanta el pedido al suplidor, evitando el quiebre y asegurando la venta.";
    }
}
