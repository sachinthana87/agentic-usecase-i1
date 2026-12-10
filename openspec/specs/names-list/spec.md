# names-list Specification

## Purpose

Lets clients retrieve a fixed list of names from the backend as a JSON array, as the first data-returning REST endpoint.

## Requirements

### Requirement: Names endpoint returns the list as a JSON array
The system SHALL expose `GET /api/names` that returns HTTP 200 with a JSON array of strings, in the order `"Sachin"`, `"Jenny"`, and no other elements.

#### Scenario: Client requests the names
- **WHEN** a client sends `GET /api/names`
- **THEN** the response status is 200
- **AND** the body is the JSON array `["Sachin", "Jenny"]`

#### Scenario: Response is JSON
- **WHEN** a client sends `GET /api/names`
- **THEN** the `Content-Type` header is `application/json`

### Requirement: Names endpoint follows the configured CORS policy
The system SHALL apply to `GET /api/names` the same cross-origin policy as the rest of the API: allowed from the configured web origins, and not from any other origin.

#### Scenario: Request from the default web origin
- **WHEN** a request to `/api/names` carries `Origin: http://localhost:3000`
- **THEN** the response includes an `Access-Control-Allow-Origin` header for that origin

#### Scenario: Request from an unlisted origin
- **WHEN** a request to `/api/names` carries `Origin: http://evil.example`
- **THEN** the response does not include an `Access-Control-Allow-Origin` header for that origin
