Feature: BBC Shop End-to-End User Journey

  Scenario: Successful login to BBC Shop
    Given the user navigates to BBC shop login page
    When the user logs in with valid BBC credentials
    Then the user should land on account page successfully
    And the user should see the correct page content


  Scenario: Verify header menu items on landing page
    Given the user logs into BBC Shop
    When the user should land on account page successfully
    Then the user should see the following header menu items
      | menuItem      |
      | New           |
      | Best Sellers  |
      | Brands        |
      | Products      |
      | Bluey         |
      | Doctor Who    |
      | Top Gear      |
      | Gifts         |


  Scenario: Search and add multiple products to basket
    Given the user is logged into BBC Shop
    When the user searches and adds the following products to the basket
      | productName                       |
      | Bluey Tote Bag Doing Great        |
      | Doctor Who Monster Pin Button Set |
    And the user should proceed to checkout
    Then the user should land on checkout page
    Then the user should see the following products on the checkout page
      | productName                       |
      | Bluey Tote Bag Doing Great        |
      | Doctor Who Monster Pin Button Set |
    And the user should see 2 items on the checkout page