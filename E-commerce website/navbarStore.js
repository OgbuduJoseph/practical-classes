// Navbar Store - State Management
class NavbarStore {
  constructor() {
    this.state = {
      cartItems: [],
      cartCount: 0,
      searchQuery: '',
      isMenuOpen: false,
      notifications: 0
    };
    this.subscribers = [];
  }

  // Subscribe to state changes
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
    };
  }

  // Notify all subscribers of state change
  notifySubscribers() {
    this.subscribers.forEach(callback => callback(this.state));
  }

  // Get current state
  getState() {
    return this.state;
  }

  // Add item to cart
  addToCart(item) {
    const existingItem = this.state.cartItems.find(i => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.state.cartItems.push({ ...item, quantity: 1 });
    }
    this.state.cartCount = this.state.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    this.notifySubscribers();
  }

  // Remove item from cart
  removeFromCart(itemId) {
    this.state.cartItems = this.state.cartItems.filter(item => item.id !== itemId);
    this.state.cartCount = this.state.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    this.notifySubscribers();
  }

  // Update search query
  updateSearchQuery(query) {
    this.state.searchQuery = query;
    this.notifySubscribers();
  }

  // Toggle menu
  toggleMenu() {
    this.state.isMenuOpen = !this.state.isMenuOpen;
    this.notifySubscribers();
  }

  // Clear cart
  clearCart() {
    this.state.cartItems = [];
    this.state.cartCount = 0;
    this.notifySubscribers();
  }

  // Update notifications
  setNotifications(count) {
    this.state.notifications = count;
    this.notifySubscribers();
  }
}

// Create and export a singleton instance
const navbarStore = new NavbarStore();
