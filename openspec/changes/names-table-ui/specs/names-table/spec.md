# Spec Delta

## Purpose

Shows a person the names the backend returns from its names endpoint, in a table on the web home page, so the data can be read without developer tools.

## ADDED Requirements

### Requirement: Page lists the names in a table
The web home page SHALL request `GET /api/names` from the backend at the configured base URL (`NEXT_PUBLIC_API_URL`, default `http://localhost:8000`) and display the returned names in a table with one row per name, in the order returned, under a column headed "Name".

#### Scenario: Backend returns names
- **WHEN** the home page loads and the backend answers with `["Sachin", "Jenny"]`
- **THEN** the page displays a table with a "Name" column and two rows, "Sachin" then "Jenny"

#### Scenario: Backend returns an empty list
- **WHEN** the home page loads and the backend answers with `[]`
- **THEN** the page displays a message that there are no names, and no data rows

### Requirement: Page shows progress while names load
The web home page SHALL display a loading message in place of the table until the names request completes.

#### Scenario: Request in flight
- **WHEN** the home page has requested the names and no response has arrived
- **THEN** the page displays a loading message and no table rows

### Requirement: Page reports names that cannot be loaded
The web home page SHALL display a clear message that the names could not be loaded when the request fails, the backend answers with a non-2xx status, or the response body is not a JSON array of strings, and SHALL NOT crash.

#### Scenario: Backend is not running
- **WHEN** the home page loads and the names request fails
- **THEN** the page displays a message that the names could not be loaded

#### Scenario: Backend returns an error status
- **WHEN** the home page loads and the backend answers the names request with a non-2xx status
- **THEN** the page displays a message that the names could not be loaded

#### Scenario: Response is not a list of strings
- **WHEN** the home page loads and the backend answers with a body that is not a JSON array of strings
- **THEN** the page displays a message that the names could not be loaded

### Requirement: Names table and health status are independent
A failure of the names request SHALL NOT change the backend-health display, and a failure of the health request SHALL NOT prevent the names table from showing.

#### Scenario: Names fail, health succeeds
- **WHEN** the health request succeeds and the names request fails
- **THEN** the page shows the backend as healthy and shows the names error message

#### Scenario: Health fails, names succeed
- **WHEN** the health request fails and the names request succeeds
- **THEN** the page shows the backend as unreachable and still shows the names table
