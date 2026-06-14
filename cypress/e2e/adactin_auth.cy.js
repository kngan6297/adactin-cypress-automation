describe('Adactin Hotel App - Register (Manual TC_REG_xx)', () => {
  beforeEach(() => {
    cy.visit('/Register.php');
  });

  it('TC_REG_02 - should fail when username is empty', () => {
    cy.fillRegisterForm({ username: null });
    cy.submitRegister();

    cy.contains('Username is Empty').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_03 - should fail when confirm password does not match', () => {
    cy.fillRegisterForm({
      confirmPassword: 'Aa@11111',
    });
    cy.submitRegister();

    cy.contains('Passwords Do Not Match').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_04 - should fail with incorrect captcha', () => {
    cy.fillRegisterForm({ captcha: 'wrongcaptcha' });
    cy.submitRegister();

    cy.contains('Captcha is Invalid').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_05 - should fail when terms and conditions are not accepted', () => {
    cy.fillRegisterForm({ agreeTerms: false });
    cy.submitRegister();

    cy.contains('You must agree to Terms and Conditions').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_06 - should fail with invalid email format', () => {
    cy.fillRegisterForm({ email: 'nguyenvanan' });
    cy.submitRegister();

    cy.contains('Invalid email, Please enter correct email.').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_08 - should clear all fields when reset is clicked', () => {
    cy.get('#username').type('sampleuser');
    cy.get('#password').type('Aa@12345');
    cy.get('#re_password').type('Aa@12345');
    cy.get('#full_name').type('Sample User');
    cy.get('#email_add').type('sample@example.com');
    cy.get('#captcha-form').type('1234');
    cy.get('#tnc_box').check({ force: true });

    cy.get('#Reset').click({ force: true });

    cy.get('#username').should('have.value', '');
    cy.get('#password').should('have.value', '');
    cy.get('#re_password').should('have.value', '');
    cy.get('#full_name').should('have.value', '');
    cy.get('#email_add').should('have.value', '');
    cy.get('#captcha-form').should('have.value', '');
    cy.get('#tnc_box').should('not.be.checked');
  });

  it('TC_REG_10 - should fail when username or password is too short', () => {
    cy.fillRegisterForm({
      username: 'abc',
      password: '123',
      confirmPassword: '123',
    });
    cy.submitRegister();

    cy.contains('Username must contain minimum 8 characters').should('be.visible');
    cy.contains('Password must contain minimum 6 characters').should('be.visible');
    cy.url().should('include', 'Register.php');
  });

  it('TC_REG_11 - should stay on register page with special characters in username', () => {
    cy.fillRegisterForm({ username: 'admin@#$' });
    cy.submitRegister();

    cy.url().should('include', 'Register.php');
    cy.contains('Search Hotel').should('not.exist');
  });
});

describe('Adactin Hotel App - Login (Manual TC_LOG_xx)', () => {
  const validUser = { username: 'John', password: 'Yoyo123' };

  beforeEach(() => {
    cy.visit('/');
  });

  it('TC_LOG_02 - should fail with incorrect password', () => {
    cy.get('#username').type(validUser.username);
    cy.get('#password').type('wrong_password');
    cy.get('#login').click();

    cy.contains('Invalid Login details').should('be.visible');
    cy.url().should('not.include', 'SearchHotel.php');
  });

  it('TC_LOG_03 - should fail when username and password are empty', () => {
    cy.get('#login').click({ force: true });

    cy.contains('Enter Username').should('be.visible');
    cy.url().should('not.include', 'SearchHotel.php');
  });

  it('TC_LOG_04 - should fail with unregistered username', () => {
    cy.get('#username').type('nonexistent_user_xyz');
    cy.get('#password').type('anypassword');
    cy.get('#login').click();

    cy.contains('Invalid Login details').should('be.visible');
    cy.url().should('not.include', 'SearchHotel.php');
  });

  it('TC_LOG_05 - should navigate to register page from login link', () => {
    cy.contains('New User Register Here').click();

    cy.url().should('include', 'Register.php');
    cy.contains('New User Registration Form').should('be.visible');
  });

  it('TC_LOG_06 - should open forgot password page and validate email field', () => {
    cy.contains('Forgot Password?').click();

    cy.url().should('include', 'ForgotPassword.php');
    cy.get('#emailadd_recovery').should('be.visible');

    cy.get('#Submit').click({ force: true });
    cy.contains('Email Address is Empty').should('be.visible');
  });

  it('TC_LOG_07 - should reject password with wrong letter case', () => {
    cy.get('#username').type(validUser.username);
    cy.get('#password').type(validUser.password.toLowerCase());
    cy.get('#login').click();

    cy.url().should('not.include', 'SearchHotel.php');
    cy.contains('Invalid Login details').should('be.visible');
  });
});
