class InventoryPage {
  elements = {
    productList:    () => cy.get('.inventory_item'),
    productNames:   () => cy.get('.inventory_item_name'),
    sortDropdown:   () => cy.get('[data-test="product-sort-container"]'),
    cartBadge:      () => cy.get('.shopping_cart_badge'),
    cartIcon:       () => cy.get('.shopping_cart_link'),
    addToCartBtns:  () => cy.get('[data-test^="add-to-cart"]'),
    burgerMenu:     () => cy.get('#react-burger-menu-btn'),
    logoutLink:     () => cy.get('#logout_sidebar_link'),
  };

  getProductCount() {
    return this.elements.productList();
  }

  sortBy(option) {
    // option: 'az', 'za', 'lohi', 'hilo'
    this.elements.sortDropdown().select(option);
  }

  addFirstItemToCart() {
    this.elements.addToCartBtns().first().click();
  }

  getCartBadgeCount() {
    return this.elements.cartBadge();
  }

  goToCart() {
    this.elements.cartIcon().click();
  }

  logout() {
    this.elements.burgerMenu().click();
    this.elements.logoutLink().click();
  }
}

module.exports = new InventoryPage();
