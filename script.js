// Função para gerar código de compra
function generatePurchaseCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'SF-';
    for (let i = 0; i < 8; i++) {
        if (i === 4) code += '-';
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Função para copiar texto para a área de transferência
function copyToClipboard(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    // Feedback visual
    const originalText = event.target.textContent;
    event.target.textContent = 'Copiado!';
    event.target.style.background = '#4dff88';
    event.target.style.color = '#0a0a1f';
    
    setTimeout(() => {
        event.target.textContent = originalText;
        event.target.style.background = '';
        event.target.style.color = '';
    }, 2000);
}

// Modal de compra
const modal = document.getElementById('purchaseModal');
const closeModal = document.querySelector('.close-modal');
const copyCodeBtn = document.getElementById('copyCodeBtn');
const purchaseCodeElement = document.getElementById('purchaseCode');

// Abrir modal ao clicar em comprar
document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function() {
        const product = this.getAttribute('data-product');
        const price = this.getAttribute('data-price');
        
        document.getElementById('productName').textContent = `Produto: ${product}`;
        document.getElementById('productPrice').textContent = `Valor: R$ ${price}`;
        
        const purchaseCode = generatePurchaseCode();
        purchaseCodeElement.textContent = purchaseCode;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// Fechar modal
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Copiar código de compra
copyCodeBtn.addEventListener('click', function() {
    copyToClipboard(purchaseCodeElement.textContent);
});

// Copiar IP do servidor
document.querySelector('.copy-btn').addEventListener('click', function() {
    const ip = this.getAttribute('data-ip');
    copyToClipboard(ip);
    
    // Feedback visual
    const originalText = this.textContent;
    this.textContent = 'IP Copiado!';
    this.style.background = '#4dff88';
    
    setTimeout(() => {
        this.textContent = originalText;
        this.style.background = '';
    }, 2000);
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animação de entrada para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.vip-card, .key-card, .command-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// Efeito de digitação no título
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Iniciar efeito de digitação quando a página carregar
window.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 80);
    }, 500);
});

// Efeito de partículas no background (simplificado)
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.position = 'fixed';
    particlesContainer.style.top = '0';
    particlesContainer.style.left = '0';
    particlesContainer.style.width = '100%';
    particlesContainer.style.height = '100%';
    particlesContainer.style.pointerEvents = 'none';
    particlesContainer.style.zIndex = '1';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(0, 255, 255, ' + (Math.random() * 0.5 + 0.1) + ')';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.5)';
        
        particlesContainer.appendChild(particle);
        
        // Animação simples
        animateParticle(particle);
    }
}

function animateParticle(particle) {
    let x = parseFloat(particle.style.left);
    let y = parseFloat(particle.style.top);
    let xSpeed = (Math.random() - 0.5) * 0.5;
    let ySpeed = (Math.random() - 0.5) * 0.5;
    
    function move() {
        x += xSpeed;
        y += ySpeed;
        
        if (x < 0 || x > 100) xSpeed *= -1;
        if (y < 0 || y > 100) ySpeed *= -1;
        
        particle.style.left = x + 'vw';
        particle.style.top = y + 'vh';
        
        requestAnimationFrame(move);
    }
    
    move();
}

// Iniciar partículas
createParticles();