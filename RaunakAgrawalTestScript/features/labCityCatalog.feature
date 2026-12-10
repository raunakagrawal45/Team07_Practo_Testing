Feature: Lab Tests City Catalog and Cart Behavior (TS_Lab_03)

  Background:
    Given I open the Practo Lab Tests page as a guest

  @static @positive @TC_Lab_03_01
  Scenario: Load static supported city lab catalog
    When I select "Pune" from the lab city selector
    Then "Pune" should be active and its lab catalog should load

  @parameterized @positive @TC_Lab_03_04
  Scenario Outline: Load parameterized supported city catalogs in clean sessions
    When I select "<city>" from the lab city selector
    Then "<city>" should be active and its lab catalog should load

    Examples:
      | city      |
      | Bangalore |
      | Hyderabad |

  @positive @TC_Lab_03_05
  Scenario: Switch city while the guest cart is empty
    Given I select "Pune" from the lab city selector
    And the guest cart count should be 0
    When I select "Mumbai" from the lab city selector
    Then "Mumbai" should be active and its lab catalog should load
    And the guest cart count should be 0

  @positive @TC_Lab_03_06
  Scenario: Add a lab test to guest cart after switching cities
    Given I select "Pune" from the lab city selector
    When I select "Delhi" from the lab city selector
    And I add the first available lab test to the guest cart
    Then "Delhi" should be active and its lab catalog should load
    And the guest cart count should be 1

  @positive @TC_Lab_03_07
  Scenario: Switching city resets an existing guest cart item
    Given I select "Pune" from the lab city selector
    And I add the first available lab test to the guest cart
    And the guest cart count should be 1
    When I select "Mumbai" from the lab city selector
    Then "Mumbai" should be active and its lab catalog should load
    And the guest cart count should be 0

  @positive @TC_Lab_03_08
  Scenario: Refreshing the page preserves the active city catalog
    Given I select "Mumbai" from the lab city selector
    When I refresh the Lab Tests page
    Then "Mumbai" should be active and its lab catalog should load

  @negative @TC_Lab_03_09
  Scenario: Reject unsupported city input in the city selector
    When I search for unsupported city "XYZCity123" in the city selector
    Then "XYZCity123" should not be selectable as a supported city
