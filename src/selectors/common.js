/**
 * Reusable selector patterns for common UI elements.
 *
 * Taiko uses smart selectors that find elements by visible text, labels,
 * and proximity. This module defines commonly used selector combinations
 * to promote consistency across test scripts.
 *
 * @example
 *   const { loginForm } = require("../src/selectors/common");
 *   await write("user@test.com", into(loginForm.emailField));
 */

const { textBox, button, link, text, $, into } = require("taiko");

/** Selectors for a typical login form. */
const loginForm = {
  emailField: textBox("Email"),
  passwordField: textBox("Password"),
  submitButton: button("Log in"),
  signUpLink: link("Sign up"),
  forgotPasswordLink: link("Forgot password"),
};

/** Selectors for a typical search interface. */
const searchUI = {
  searchBox: textBox({ placeholder: "Search" }),
  searchButton: button("Search"),
  resultCount: text(/\d+ results?/),
};

/** Selectors for common navigation elements. */
const navigation = {
  homeLink: link("Home"),
  profileLink: link("Profile"),
  settingsLink: link("Settings"),
  logoutButton: button("Log out"),
};

module.exports = { loginForm, searchUI, navigation };
