// Initialize navbar UI
function initializeApp() {
  const app = document.getElementById('app');
  
  // Create navbar HTML structure
  const navbar = document.createElement('nav');
  navbar.className = 'navbar';
  navbar.innerHTML = `
    <div class="navbar-container">
      <div class="navbar-top">
        <div class="logo-section">
          <img src="./imagess/image.png" alt="Nike Logo" class="logo">
          <span class="brand-name">Nike Store</span>
        </div>
        
        <div class="search-section">
          <input 
            type="text" 
            placeholder="Search products..." 
            class="search-input"
            id="searchInput"
          >
          <button class="search-btn"><i class="fas fa-search"></i></button>
        </div>
        
        <div class="nav-actions">
          <button class="nav-btn" id="notificationBtn" title="Notifications">
            <i class="fas fa-bell"></i>
            <span class="notification-badge" id="notificationBadge">0</span>
          </button>
          <button class="nav-btn" id="cartBtn" title="Shopping Cart">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-badge" id="cartBadge">0</span>
          </button>
          <button class="nav-btn menu-toggle" id="menuToggle" title="Menu">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
      
      <div class="navbar-menu" id="navMenu">
        <a href="#" class="menu-link">Home</a>
        <a href="#" class="menu-link">Men</a>
        <a href="#" class="menu-link">Women</a>
        <a href="#" class="menu-link">Kids</a>
        <a href="#" class="menu-link">Sale</a>
        <a href="#" class="menu-link">Contact</a>
      </div>
    </div>
  `;
  
  app.appendChild(navbar);
  
  // Setup event listeners
  setupEventListeners();
  
  // Subscribe to store changes
  subscribeToStore();
}

function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    navbarStore.updateSearchQuery(e.target.value);
  });
  
  // Menu toggle
  const menuToggle = document.getElementById('menuToggle');
  menuToggle.addEventListener('click', () => {
    navbarStore.toggleMenu();
  });
  
  // Cart button
  const cartBtn = document.getElementById('cartBtn');
  cartBtn.addEventListener('click', () => {
    alert(`Items in cart: ${navbarStore.getState().cartCount}`);
  });
}

function subscribeToStore() {
  // Subscribe to store changes and update UI
  navbarStore.subscribe((state) => {
    // Update cart badge
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.textContent = state.cartCount;
    
    // Update notification badge
    const notificationBadge = document.getElementById('notificationBadge');
    notificationBadge.textContent = state.notifications;
    
    // Update menu visibility
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active', state.isMenuOpen);
  });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
