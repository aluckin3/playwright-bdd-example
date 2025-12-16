Feature: Playwright Home Page

  Scenario: Check title
    Given I am on Playwright home page as dev
    When I click link "Get started"
    Then I see in title "Installation"

  Scenario: Check title as qa
    Given I am on Playwright home page as qa
    When I click link "Get started"
    Then I see in title "Installation"
