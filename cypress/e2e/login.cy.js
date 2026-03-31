import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Login', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('logs in with valid credentials', () => {
    cy.fixture('users').then((users) => {
      LoginPage.login(users.standard.username, users.standard.password);
      cy.url().should('include', '/inventory');
    });
  });

  it('shows error for invalid credentials', () => {
    cy.fixture('users').then((users) => {
      LoginPage.login(users.invalid.username, users.invalid.password);
      LoginPage.getErrorMessage()
        .should('be.visible')
        .and('contain', 'Username and password do not match');
    });
  });

  it('shows error for locked out user', () => {
    cy.fixture('users').then((users) => {
      LoginPage.login(users.locked.username, users.locked.password);
      LoginPage.getErrorMessage()
        .should('be.visible')
        .and('contain', 'locked out');
    });
  });

  it('shows error when username is empty', () => {
    LoginPage.login('', 'secret_sauce');
    LoginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Username is required');
  });

  it('logs out successfully', () => {
    cy.fixture('users').then((users) => {
      LoginPage.login(users.standard.username, users.standard.password);
      InventoryPage.logout();
      cy.url().should('eq', Cypress.config('baseUrl') + '/');
    });
  });
});
