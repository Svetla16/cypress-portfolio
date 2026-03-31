// Custom command: login via UI
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});

// Custom command: login bypassing UI (sets session storage directly — faster for non-login tests)
Cypress.Commands.add('loginFast', () => {
  cy.fixture('users').then((users) => {
    cy.visit('/', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem(
          'session-username',
          users.standard.username
        );
      },
    });
    cy.login(users.standard.username, users.standard.password);
  });
});
