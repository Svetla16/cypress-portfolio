import InventoryPage from '../pages/InventoryPage';

describe('Inventory', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  it('displays 6 products', () => {
    InventoryPage.getProductCount().should('have.length', 6);
  });

  it('sorts products A to Z by default', () => {
    InventoryPage.elements.productNames().then((items) => {
      const names = [...items].map((el) => el.innerText);
      expect(names).to.deep.equal([...names].sort());
    });
  });

  it('sorts products Z to A', () => {
    InventoryPage.sortBy('za');
    InventoryPage.elements.productNames().then((items) => {
      const names = [...items].map((el) => el.innerText);
      expect(names).to.deep.equal([...names].sort().reverse());
    });
  });

  it('adds item to cart and updates badge', () => {
    InventoryPage.addFirstItemToCart();
    InventoryPage.getCartBadgeCount().should('have.text', '1');
  });
});
