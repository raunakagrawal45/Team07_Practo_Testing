@TS_Articles_04
Feature: Health Articles Search and Recovery on Practo HealthFeed

  Background:
    Given the user is on the Practo HealthFeed page

  @positive @smoke
  Scenario: Navigate from Practo homepage to Health Articles and search for hair
    Given the user opens Health Articles from the Practo homepage
    When the user searches for article topic "hair"
    Then relevant health articles for "hair" should be displayed

  @positive @parameterized
  Scenario Outline: Search static topics and case-variant keywords
    When the user searches for article topic "<keyword>"
    Then relevant health articles for "<keyword>" should be displayed

    Examples:
      | keyword   |
      | diabetes  |
      | nutrition |
      | exercise  |
      | Diabetes  |
      | DIABETES  |

  @positive @datatable
  Scenario: Search multiple health topics using a Cucumber DataTable
    When the user searches and verifies each topic from the DataTable:
      | keyword       |
      | diet          |
      | sleep         |
      | dental health |
    Then all DataTable topic searches should return relevant articles

  @positive @data-driven
  Scenario: Search all health topics configured in the JSON test data file
    When the user executes the data-driven article search from JSON
    Then every JSON keyword should return relevant articles

  @positive
  Scenario: Open an article from search results and verify its heading
    When the user searches for article topic "nutrition"
    And the user opens the first article from the search results
    Then the opened article heading should match the selected card title

  @positive
  Scenario: Replace an active search keyword with a new topic
    When the user replaces search topic "diabetes" with "exercise"
    Then the results should reflect "exercise" without stale "diabetes" results

  @positive @recovery
  Scenario: Recover with a valid search after an unmatched query
    When the user searches for unmatched keyword "zzqv_no_article_7291"
    Then the no-match empty state should be displayed
    When the user searches for article topic "nutrition"
    Then relevant health articles for "nutrition" should be displayed

  @negative
  Scenario: Searching blank or whitespace-only input returns no misleading articles
    When the user submits an empty search keyword
    Then the user should remain on the HealthFeed page
    When the user submits a whitespace-only search keyword "   "
    Then no matching articles should be displayed
