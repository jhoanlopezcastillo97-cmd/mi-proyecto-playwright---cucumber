@vercarrito
Feature: Cart View
  A user can see all products added to the shopping cart.

  Scenario: View items added in the cart
    Given A logged in user has added the product "Sauce Labs Backpack" to the cart
    When The user navigates to the shopping cart
    Then The product "Sauce Labs Backpack" must appear in the cart page
