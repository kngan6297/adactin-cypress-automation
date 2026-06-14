Cypress.Commands.add('fillRegisterForm', ({
  username = 'testuser12345',
  password = 'Aa@12345',
  confirmPassword = password,
  fullName = 'Test User',
  email = 'testuser12345@example.com',
  captcha,
  agreeTerms = true,
} = {}) => {
  if (username !== null && username !== undefined) {
    cy.get('#username').clear().type(String(username));
  } else {
    cy.get('#username').clear();
  }

  cy.get('#password').clear().type(String(password));
  cy.get('#re_password').clear().type(String(confirmPassword));
  cy.get('#full_name').clear().type(String(fullName));
  cy.get('#email_add').clear().type(String(email));

  if (captcha !== undefined && captcha !== null) {
    cy.get('#captcha-form').clear().type(String(captcha));
  }

  cy.get('#tnc_box').then(($checkbox) => {
    if (agreeTerms && !$checkbox.is(':checked')) {
      cy.wrap($checkbox).check({ force: true });
    } else if (!agreeTerms && $checkbox.is(':checked')) {
      cy.wrap($checkbox).uncheck({ force: true });
    }
  });
});

Cypress.Commands.add('submitRegister', () => {
  cy.get('#Submit').click({ force: true });
});
