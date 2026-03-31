import InventoryPage from '../pages/InventoryPage';
import CheckoutPage from '../pages/CheckoutPage';

describe('Checkout', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.standard.username, users.standard.password);
      InventoryPage.addFirstItemToCart();
      InventoryPage.goToCart();
      cy.get('[data-test="checkout"]').click();
    });
  });

  it('completes checkout with valid details', () => {
    CheckoutPage.fillForm('Svetla', 'Dimitrova', '1000');
    CheckoutPage.continue();
    CheckoutPage.finish();
    CheckoutPage.getConfirmationMessage()
      .should('be.visible')
      .and('contain', 'Thank you for your order');
  });

  it('shows error when first name is missing', () => {
    CheckoutPage.fillForm('', 'Dimitrova', '1000');
    CheckoutPage.continue();
    CheckoutPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'First Name is required');
  });

  it('shows error when postal code is missing', () => {
    CheckoutPage.fillForm('Svetla', 'Dimitrova', '');
    CheckoutPage.continue();
    CheckoutPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Postal Code is required');
  });
});
