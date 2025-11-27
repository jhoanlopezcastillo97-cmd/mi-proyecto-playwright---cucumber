@agregarcarrito
Feature: Add Product to Cart
  A user can add a product to the shopping cart.

  Scenario: Add a product to the cart from the products page
    Given A logged in user is on the products page
    When The user adds the product "Sauce Labs Backpack" to the cart
    Then The cart icon should show 1 item
