// ============================================
// PORTFOLIO DATA - MASUKKAN URL UNTUK BACKLINK GUNA MENGOPTIMALKAN SEO
// ============================================
const portfolioData = [
    {
        id: 1,
        title: "Toko Online Fashion Modern",
        description: "Website e-commerce fashion dengan desain minimalis, sistem pembayaran terintegrasi, dan manajemen produk yang mudah.",
        category: "ecommerce",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"]
    },
    {
        id: 2,
        title: "Portal Berita Teknologi Terkini",
        description: "Website berita teknologi dengan update real-time, sistem komentar, dan desain yang optimal untuk pembaca.",
        category: "blog",
        image: "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["Next.js", "GraphQL", "PostgreSQL", "AWS"]
    },
    {
        id: 3,
        title: "Website Restoran Premium",
        description: "Website perusahaan untuk restoran mewah dengan sistem reservasi online, menu digital, dan galeri makanan.",
        category: "business",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["Vue.js", "Express", "MySQL", "Socket.io"]
    },
    {
        id: 4,
        title: "Aplikasi Manajemen Proyek",
        description: "Web application untuk manajemen proyek dengan fitur kolaborasi tim, pelacakan progress, dan reporting.",
        category: "webapp",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["React", "Firebase", "Material-UI", "Chart.js"]
    },
    {
        id: 5,
        title: "Platform Real Estate",
        description: "Website listing properti dengan pencarian canggih, virtual tour, dan sistem manajemen agen properti.",
        category: "business",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["Angular", "PHP", "MySQL", "Google Maps API"]
    },
    {
        id: 6,
        title: "Digital Agency Portfolio",
        description: "Website portfolio untuk agency digital marketing dengan showcase project, testimoni klien, dan contact form.",
        category: "business",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"]
    },
    {
        id: 7,
        title: "E-Learning Platform",
        description: "Platform pembelajaran online dengan sistem kursus, quiz interaktif, progress tracking, dan sertifikat digital.",
        category: "webapp",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["Laravel", "Vue.js", "MySQL", "Video.js"]
    },
    {
        id: 8,
        title: "Travel Blog & Guide",
        description: "Website travel blog dengan panduan destinasi, galeri foto, itinerary planner, dan booking integration.",
        category: "blog",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["WordPress", "PHP", "jQuery", "REST API"]
    },
    {
        id: 9,
        title: "Website Kesehatan Online",
        description: "Platform konsultasi kesehatan dengan booking dokter, artikel kesehatan, dan telemedicine.",
        category: "webapp",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["React Native", "Node.js", "MongoDB", "Socket.io"]
    },
    {
        id: 10,
        title: "Marketplace Handmade",
        description: "Platform untuk penjual produk handmade dengan sistem review, payment gateway, dan kurir.",
        category: "ecommerce",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["Laravel", "Vue.js", "MySQL", "Midtrans"]
    },
    {
        id: 11,
        title: "Blog Kuliner Nusantara",
        description: "Website resep masakan Indonesia dengan tutorial video, bahan-bahan, dan step-by-step.",
        category: "blog",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["WordPress", "PHP", "jQuery", "YouTube API"]
    },
    {
        id: 12,
        title: "Website Startup Fintech",
        description: "Platform fintech untuk pinjaman online dengan sistem verifikasi, scoring, dan pembayaran.",
        category: "business",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        websiteUrl: "#",
        technologies: ["React", "Node.js", "PostgreSQL", "Firebase"]
    }
];

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 10;
let filteredPortfolioData = [];

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize portfolio
    filteredPortfolioData = [...portfolioData];
    renderPortfolioItems();
    
    // Initialize portfolio filter
    initPortfolioFilter();
    
    // Initialize pagination controls
    initPaginationControls();
    
    // Initialize back to top button
    initBackToTopButton();
    
    // Initialize animations
    initAnimations();
});

// ============================================
// RENDER PORTFOLIO ITEMS WITH PAGINATION
// ============================================
function renderPortfolioItems() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    portfolioGrid.innerHTML = '';
    
    // Calculate start and end index for current page
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = filteredPortfolioData.slice(startIndex, endIndex);
    
    if (currentItems.length === 0) {
        portfolioGrid.innerHTML = `
            <div class="text-center" style="grid-column: 1/-1; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 4rem; color: #cbd5e0; margin-bottom: 20px;"></i>
                <h3 style="color: #4a5568; margin-bottom: 10px;">Tidak ada website ditemukan</h3>
                <p style="color: #718096;">Silakan pilih kategori lain untuk melihat website kami.</p>
            </div>
        `;
        updatePaginationControls();
        return;
    }
    
    // Create portfolio items
    currentItems.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        
        // Create technologies badges
        const techBadges = item.technologies.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
        
        portfolioItem.innerHTML = `
            <div class="portfolio-img">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
            <div class="portfolio-content">
                <span class="portfolio-category">${item.category.toUpperCase()}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                
                <div class="technologies">
                    ${techBadges}
                </div>
                
                <div class="portfolio-links">
                    <a href="${item.websiteUrl}" class="btn" target="_blank">
                        <i class="fas fa-external-link-alt"></i> Kunjungi Website
                    </a>
                </div>
            </div>
        `;
        
        // Add animation delay for staggered effect
        portfolioItem.style.transitionDelay = `${index * 0.05}s`;
        portfolioGrid.appendChild(portfolioItem);
    });
    
    // Update pagination controls
    updatePaginationControls();
    
    // Trigger animations after a short delay
    setTimeout(() => {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach(item => {
            item.classList.add('visible');
        });
    }, 100);
}

// ============================================
// PORTFOLIO FILTER
// ============================================
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            currentFilter = filterValue;
            
            // Filter portfolio data
            filteredPortfolioData = filterValue === 'all' 
                ? [...portfolioData] 
                : portfolioData.filter(item => item.category === filterValue);
            
            // Reset to first page
            currentPage = 1;
            
            // Render filtered items
            renderPortfolioItems();
            
            // Scroll to portfolio section
            document.querySelector('.portfolio').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// ============================================
// PAGINATION CONTROLS
// ============================================
function initPaginationControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            renderPortfolioItems();
            scrollToPortfolioGrid();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        const totalPages = Math.ceil(filteredPortfolioData.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderPortfolioItems();
            scrollToPortfolioGrid();
        }
    });
}

function updatePaginationControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageInfo = document.getElementById('pageInfo');
    
    const totalItems = filteredPortfolioData.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    // Update page info
    pageInfo.textContent = `Halaman ${currentPage} dari ${totalPages}`;
    
    // Update button states
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
    
    // Show/hide pagination controls
    const paginationControls = document.getElementById('paginationControls');
    if (totalPages <= 1) {
        paginationControls.style.display = 'none';
    } else {
        paginationControls.style.display = 'flex';
    }
}

function scrollToPortfolioGrid() {
    const portfolioSection = document.querySelector('.portfolio');
    portfolioSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// ============================================
// FILTER PORTFOLIO FROM FOOTER LINKS
// ============================================
function filterPortfolio(category) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
    
    // Update filter and data
    currentFilter = category;
    filteredPortfolioData = category === 'all' 
        ? [...portfolioData] 
        : portfolioData.filter(item => item.category === category);
    
    // Reset to first page
    currentPage = 1;
    
    // Render filtered items
    renderPortfolioItems();
    
    // Scroll to portfolio section
    document.querySelector('.portfolio').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// ANIMATIONS ON SCROLL
// ============================================
function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // For stat items
                if (entry.target.classList.contains('stat-item')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                // For portfolio items - handled separately in renderPortfolioItems
            }
        });
    }, observerOptions);
    
    // Observe stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}