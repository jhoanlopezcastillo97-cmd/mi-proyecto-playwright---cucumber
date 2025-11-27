@completarcompra
Feature: Checkout
  A user can complete the purchase process.

  Scenario: Complete checkout process successfully
    Given A logged in user has a product in the cart
    When The user completes all the checkout steps with firstname "Jhoan", lastname "Lopez", postalcode "00001"
    Then The checkout confirmation page should be displayed
