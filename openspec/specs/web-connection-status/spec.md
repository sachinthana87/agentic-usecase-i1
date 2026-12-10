# web-connection-status Specification

## Purpose

Shows a person, at a glance, whether the web app can reach the backend, so the connection can be verified without developer tools.

## Requirements

### Requirement: Page shows backend health
The web home page SHALL request `GET /api/health` from the backend at the configured base URL (`NEXT_PUBLIC_API_URL`, default `http://localhost:8000`) and display the reported status.

#### Scenario: Backend is healthy
- **WHEN** the home page loads and the backend answers with status `ok`
- **THEN** the page displays that the backend is healthy, including the status value `ok`

### Requirement: Page reports an unreachable backend
The web home page SHALL display a clear message that the backend is unreachable when the request fails or does not return a healthy response, and SHALL NOT crash.

#### Scenario: Backend is not running
- **WHEN** the home page loads and the request to the backend fails
- **THEN** the page displays a message that the backend is unreachable

#### Scenario: Backend returns an error status
- **WHEN** the home page loads and the backend answers with a non-2xx status
- **THEN** the page displays a message that the backend is unreachable
