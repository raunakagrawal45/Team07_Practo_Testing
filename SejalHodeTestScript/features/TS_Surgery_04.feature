Feature: TS_Surgery_04 - Treatment-Specific Consultation Navigation and Support Handoff
  As a Practo Surgeries user
  I want to navigate treatment-specific consultation forms, verify support handoff, and see input validation
  So that I can safely book or inquire about a surgery treatment

  Background:
    Given the user is on the Practo Surgeries page

  # --- Static Positive Scenarios (TC_Surgery_04_01, TC_Surgery_04_02, TC_Surgery_04_03, TC_Surgery_04_05, TC_Surgery_04_06) ---

  @positive @static @TC_Surgery_04_01
  Scenario: Open Piles treatment consultation modal
    When the user selects the "Piles" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "Piles"
    And the consultation form should contain Name, Contact Number, City, and Book Appointment controls

  @positive @static @TC_Surgery_04_02
  Scenario: Open Varicose Veins treatment consultation modal
    When the user selects the "Varicose Veins" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "Varicose Veins"

  @positive @static @TC_Surgery_04_03
  Scenario: Open Hernia treatment consultation modal and verify form accessibility
    When the user selects the "Hernia" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "Hernia"
    And the consultation form should contain Name, Contact Number, City, and Book Appointment controls

  # --- State Isolation Positive Scenario (TC_Surgery_04_07) ---

  @positive @TC_Surgery_04_07
  Scenario: Switch between treatments without stale modal content
    When the user selects the "Piles" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "Piles"
    When the user closes the treatment consultation modal
    And the user selects the "Hernia" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "Hernia"
    And the consultation modal should not contain stale text "Piles"

  # --- Support Handoff Positive Scenario (TC_Surgery_03 / TC_Surgery_04_08) ---

  @positive @whatsapp @TC_Surgery_03 @TC_Surgery_04_08
  Scenario: Verify Chat with Us opens an official WhatsApp support destination
    When the user inspects the Chat with Us WhatsApp support link
    Then the WhatsApp support destination should point to an official WhatsApp URL

  # --- Parameterized Data-Driven Scenario Outline (TC_Surgery_04_04) ---

  @positive @parameterized @data-driven @TC_Surgery_04_04
  Scenario Outline: Navigate popular treatments using parameterized Scenario Outline
    When the user selects the "<treatment>" treatment under Treatments Offered
    Then the consultation modal should display treatment context for "<expectedKeyword>"
    When the user closes the treatment consultation modal

    Examples:
      | treatment    | expectedKeyword |
      | Lasik        | Lasik           |
      | Cataract     | Cataract        |
      | Kidney Stone | Kidney Stone    |
      | Gallstone    | Gallstone       |

  # --- DataTable Scenario (TC_Surgery_02 / CSV-style DataTable) ---

  @positive @datatable @data-driven @TC_Surgery_02
  Scenario: Fill treatment consultation form up to submission boundary using DataTable
    When the user verifies treatment consultation readiness for the following datasets:
      | treatment    | patientName    | mobileNumber | city      |
      | Piles        | Sejal Patil    | 9876543210   | Pune      |
      | Lasik        | Rohan Verma    | 9876543211   | Mumbai    |
      | Kidney Stone | Vikram Joshi   | 9876543213   | Delhi NCR |
    Then all DataTable treatment consultation forms should be validated without live OTP submission

  # --- Negative Scenarios (TC_Surgery_04_09, TC_Surgery_04_10) ---

  @negative @TC_Surgery_04_09
  Scenario: Validate empty mandatory fields in treatment consultation modal
    When the user selects the "Hernia" treatment under Treatments Offered
    And the user clicks Book Appointment with empty mandatory fields
    Then the modal should display mandatory field validation errors and remain open

  @negative @parameterized @TC_Surgery_04_10
  Scenario Outline: Reject invalid short phone number in treatment consultation modal
    When the user selects the "<treatment>" treatment under Treatments Offered
    And the user enters short phone number "<invalidPhone>" and blurs the field
    Then the local phone validation error "Invalid Phone Number" should be visible

    Examples:
      | treatment | invalidPhone |
      | Piles     | 12345        |
      | Hernia    | 12345        |
