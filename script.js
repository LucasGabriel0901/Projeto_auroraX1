document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Configurações GSAP e ScrollTrigger
    // ==========================================
    gsap.registerPlugin(ScrollTrigger);

    // EFEITO 1: Zoom-Through do Texto Hero com Vídeo
    const zoomTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#hero-zoom",
            start: "top top", 
            end: "+=2500", 
            scrub: 1,      
            pin: true,     
            anticipatePin: 1
        }
    });

    zoomTimeline.to(".zoom-target", {
        scale: 45, // Reduzido para 45 para evitar sobrecarga de textura na GPU
        opacity: 0,
        ease: "power2.in",
        stagger: 0.1 
    });

    zoomTimeline.to(".video-bg-container", {
        scale: 1.3,
        opacity: 0,
        ease: "power1.inOut"
    }, "<");

    // EFEITO 2: Zoom-Through dos Cards
    const depthCards = gsap.utils.toArray('.depth-card');
    gsap.set(depthCards, { opacity: 0, scale: 0.2 });

    const depthTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#cards-profundos",
            start: "top top",
            end: "+=4000",
            scrub: 1,
            pin: true,
            anticipatePin: 1
        }
    });

    depthCards.forEach((card) => {
        depthTimeline.to(card, {
            scale: 1, 
            opacity: 1,
            duration: 1,
            ease: "power1.inOut"
        })
        .to(card, {
            scale: 10, 
            opacity: 0, 
            duration: 1,
            ease: "power2.in"
        }, "+=0.5"); 
    });

    // EFEITO 3: Animações de Entrada Genéricas (Fade Up)
    gsap.utils.toArray('.gs-fade-up').forEach(elem => {
        gsap.from(elem, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        });
    });

    // EFEITO 4: Seção Design - Efeito PIN (Desativado no Mobile)
    ScrollTrigger.matchMedia({
        "(min-width: 993px)": function() {
            ScrollTrigger.create({
                trigger: ".pin-container",
                start: "top 15%", 
                end: "bottom bottom", 
                pin: ".pin-image-wrapper",
                scrub: true
            });
        }
    });

    // EFEITO 5: Seção Câmera - Scroll Horizontal
    const horizontalContainer = document.querySelector(".horizontal-scroll-container");
    gsap.to(horizontalContainer, {
        x: () => -(horizontalContainer.scrollWidth - document.documentElement.clientWidth) + "px",
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-scroll-section",
            start: "top 10%",
            end: () => "+=" + horizontalContainer.offsetWidth,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

    // ==========================================
    // 2. Comportamento do Header Fixo
    // ==========================================
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. Menu Mobile (Hambúrguer)
    // ==========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    const navIcon = document.querySelector('.menu-toggle i');

    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        if (navbar.classList.contains('active')) {
            navIcon.classList.remove('ph-list');
            navIcon.classList.add('ph-x');
        } else {
            navIcon.classList.remove('ph-x');
            navIcon.classList.add('ph-list');
        }
    });

    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            navIcon.classList.remove('ph-x');
            navIcon.classList.add('ph-list');
        });
    });

    // ==========================================
    // 4. Lógica de Modais e Carrinho de Compras
    // ==========================================
    const buyBtns = document.querySelectorAll('.btn-buy');
    const buyModal = document.getElementById('buy-modal');
    const closeBuyModal = document.getElementById('close-buy-modal');
    
    const btnMinus = document.getElementById('btn-minus');
    const btnPlus = document.getElementById('btn-plus');
    const productQtd = document.getElementById('product-qtd');
    const totalPriceEl = document.getElementById('total-price');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModal = document.getElementById('close-cart-modal');
    const cartCountEl = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const confirmPurchaseBtn = document.getElementById('confirm-purchase-btn');

    const basePrice = 4999.00;
    let quantity = 1;
    let cartItemCount = 0;

    const formatCurrency = (value) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const updateModalTotal = () => {
        const total = basePrice * quantity;
        totalPriceEl.textContent = formatCurrency(total);
        productQtd.value = quantity;
    };

    buyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            quantity = 1;
            updateModalTotal();
            buyModal.classList.add('show');
        });
    });

    closeBuyModal.addEventListener('click', () => {
        buyModal.classList.remove('show');
    });

    btnPlus.addEventListener('click', () => {
        quantity++;
        updateModalTotal();
    });

    btnMinus.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            updateModalTotal();
        }
    });

    addToCartBtn.addEventListener('click', () => {
        cartItemCount += quantity;
        cartCountEl.textContent = cartItemCount;
        
        const totalCartPrice = basePrice * cartItemCount;
        
        cartItemsContainer.innerHTML = `
            <div class="cart-item">
                <div>
                    <h4>Aurora X1 Pro</h4>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">Quantidade: ${cartItemCount}</p>
                </div>
                <div style="font-weight: bold; color: var(--accent-green);">
                    ${formatCurrency(totalCartPrice)}
                </div>
            </div>
        `;
        
        cartTotalPriceEl.textContent = formatCurrency(totalCartPrice);
        cartFooter.style.display = 'block';
        buyModal.classList.remove('show');
    });

    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('show');
    });

    closeCartModal.addEventListener('click', () => {
        cartModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === buyModal) buyModal.classList.remove('show');
        if (e.target === cartModal) cartModal.classList.remove('show');
    });

    confirmPurchaseBtn.addEventListener('click', () => {
        alert("⚠️ AVISO: Este é um site protótipo.\nO produto Aurora X1 Pro não existe de verdade e esta compra não é real.\n\nObrigado por testar o sistema!");
        cartItemCount = 0;
        cartCountEl.textContent = 0;
        cartItemsContainer.innerHTML = '<p class="empty-cart">Seu carrinho está vazio no momento.</p>';
        cartFooter.style.display = 'none';
        cartModal.classList.remove('show');
    });
});