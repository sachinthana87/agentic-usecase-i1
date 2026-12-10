# api-health Specification

## Purpose

Lets clients, starting with the web app, confirm over REST that the backend is running and reachable from the browser.

## Requirements

### Requirement: Health endpoint reports liveness
The system SHALL expose `GET /api/health` that returns HTTP 200 with a JSON body containing `"status": "ok"`.

#### Scenario: Backend is running
- **WHEN** a client sends `GET /api/health`
- **THEN** the response status is 200
- **AND** the body is JSON with `status` equal to `"ok"`

### Requirement: Browser calls from the configured web origin are allowed
The system SHALL allow cross-origin requests from the origin(s) configured for the web app, defaulting to `http://localhost:3000`, and SHALL NOT allow other origins.

#### Scenario: Request from the default web origin
- **WHEN** a request to `/api/health` carries `Origin: http://localhost:3000`
- **THEN** the response includes an `Access-Control-Allow-Origin` header for that origin

#### Scenario: Request from an unlisted origin
- **WHEN** a request to `/api/health` carries `Origin: http://evil.example`
- **THEN** the response does not include an `Access-Control-Allow-Origin` header for that origin
