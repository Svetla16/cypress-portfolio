class CheckoutPage {
  elements = {
    firstNameInput:  () => cy.get('[data-test="firstName"]'),
    lastNameInput:   () => cy.get('[data-test="lastName"]'),
    postalCodeInput: () => cy.get('[data-test="postalCode"]'),
    continueButton:  () => cy.get('[data-test="continue"]'),
    finishButton:    () => cy.get('[data-test="finish"]'),
    confirmHeader:   () => cy.get('.complete-header'),
    errorMessage:    () => cy.get('[data-test="error"]'),
  };

  fillForm(firstName, lastName, postalCode) {
    this.elements.firstNameInput().type(firstName);
    this.elements.lastNameInput().type(lastName);
    this.elements.postalCodeInput().type(postalCode);
  }

  continue() {
    this.elements.continueButton().click();
  }

  finish() {
    this.elements.finishButton().click();
  }

  getConfirmationMessage() {
    return this.elements.confirmHeader();
  }

  getErrorMessage() {
    return this.elements.errorMessage();
  }
}

module.exports = new CheckoutPage();
