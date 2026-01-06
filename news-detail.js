// ========== Share Functions ==========
document.querySelector('.share-btn-facebook').addEventListener('click', function() {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.querySelector('.news-title').textContent);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
});

document.querySelector('.share-btn-twitter').addEventListener('click', function() {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.querySelector('.news-title').textContent);
  window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank', 'width=600,height=400');
});

document.querySelector('.share-btn-linkedin').addEventListener('click', function() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=400');
});

document.querySelector('.share-btn-whatsapp').addEventListener('click', function() {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.querySelector('.news-title').textContent);
  window.open(`https://wa.me/?text=${title}%20${url}`, '_blank');
});

// ========== Back to Top Button ==========
const backToTop = document.createElement('button');
backToTop.innerHTML = '↑';
backToTop.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  z-index: 999;
`;
backToTop.setAttribute('aria-label', 'Kembali ke atas');
document.body.appendChild(backToTop);

window.addEventListener('scroll', function() {
  if (window.scrollY > 500) {
    backToTop.style.opacity = '1';
    backToTop.style.visibility = 'visible';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
  }
});

backToTop.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== WhatsApp Float Button ==========
const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/6281234567890';
whatsappBtn.target = '_blank';
whatsappBtn.rel = 'noopener noreferrer';
whatsappBtn.style.cssText = `
  position: fixed;
  bottom: 90px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25D366;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
  z-index: 999;
  transition: all 0.3s ease;
  animation: pulse 2s infinite;
`;
whatsappBtn.innerHTML = `
  <svg width="32" height="32" viewBox="0 0 32 32" fill="white">
    <path d="M16 0C7.164 0 0 7.164 0 16c0 2.825.737 5.482 2.023 7.784L0 32l8.377-2.138A15.926 15.926 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.333c-2.404 0-4.662-.628-6.618-1.73l-.475-.282-4.762 1.213 1.237-4.669-.31-.492A13.253 13.253 0 012.667 16c0-7.364 5.97-13.333 13.333-13.333 7.364 0 13.333 5.97 13.333 13.333 0 7.364-5.97 13.333-13.333 13.333zm7.336-9.785c-.402-.2-2.382-1.175-2.751-1.31-.369-.134-.638-.201-.906.201-.268.402-1.04 1.31-1.275 1.578-.234.268-.469.302-.871.101-.402-.2-1.697-.625-3.233-1.994-1.195-1.065-2.001-2.38-2.235-2.782-.234-.402-.025-.619.176-.819.18-.18.402-.469.603-.704.2-.234.268-.402.402-.67.134-.268.067-.502-.033-.704-.101-.201-.906-2.185-1.242-2.993-.327-.785-.66-.679-.906-.692-.234-.012-.502-.015-.77-.015-.268 0-.704.1-1.073.502-.369.402-1.408 1.377-1.408 3.358 0 1.982 1.442 3.898 1.643 4.166.2.268 2.825 4.313 6.848 6.048.958.414 1.706.661 2.289.847.962.306 1.837.263 2.528.159.771-.115 2.382-.974 2.717-1.915.335-.94.335-1.747.234-1.915-.1-.168-.369-.268-.771-.469z"/>
  </svg>
`;
document.body.appendChild(whatsappBtn);

// ========== Reading Progress Bar ==========
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 82px;
  left: 0;
  width: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  z-index: 1001;
  transition: width 0.2s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', function() {
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight - windowHeight;
  const scrolled = window.scrollY;
  const progress = (scrolled / documentHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ========== Copy Link Button ==========
const copyLinkBtn = document.createElement('button');
copyLinkBtn.innerHTML = '🔗 Salin Link';
copyLinkBtn.className = 'share-btn';
copyLinkBtn.style.cssText = `
  background: var(--bg);
  color: var(--dark);
  border: 2px solid var(--primary);
`;

copyLinkBtn.addEventListener('click', function() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const originalText = this.innerHTML;
    this.innerHTML = '✓ Link Tersalin!';
    this.style.background = '#d1fae5';
    this.style.borderColor = '#065f46';
    this.style.color = '#065f46';
    
    setTimeout(() => {
      this.innerHTML = originalText;
      this.style.background = 'var(--bg)';
      this.style.borderColor = 'var(--primary)';
      this.style.color = 'var(--dark)';
    }, 2000);
  });
});

document.querySelector('.share-buttons').appendChild(copyLinkBtn);

// ========== Image Lightbox ==========
document.querySelectorAll('.news-content img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', function() {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: pointer;
      animation: fadeIn 0.3s ease;
    `;
    
    const imgClone = this.cloneNode();
    imgClone.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      border-radius: 8px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    `;
    
    lightbox.appendChild(imgClone);
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    lightbox.addEventListener('click', function() {
      document.body.removeChild(lightbox);
      document.body.style.overflow = '';
    });
  });
});

// ========== Smooth Scroll for Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== Related News Click Handler ==========
document.querySelectorAll('.related-news-card').forEach(card => {
  card.addEventListener('click', function() {
    // You can add navigation logic here
    console.log('Related news clicked');
  });
});

// ========== Console Message ==========
console.log('%c📰 News Detail Page Loaded', 'font-size: 16px; font-weight: bold; color: #2563eb;');
console.log('%c🤖 PT ROBOTO - Smart Technology Solutions', 'font-size: 14px; color: #7c3aed;');