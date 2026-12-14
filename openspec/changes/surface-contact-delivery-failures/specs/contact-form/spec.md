# Contact Form Specification

## MODIFIED Requirements

### Requirement: Email delivery with graceful degradation

The API SHALL report success only on provider acceptance and SHALL keep submissions out of application logs.

#### Scenario: Provider acceptance

- **WHEN** the provider returns a message ID without an error
- **THEN** the API responds `200` with `success: true`

#### Scenario: Provider failure

- **WHEN** the provider returns an error, throws, or omits the message ID
- **THEN** the API responds `502` with generic direct-email guidance and rate-limit headers

#### Scenario: Missing configuration

- **WHEN** the API key is absent
- **THEN** the API responds `503` with direct-email guidance and rate-limit headers

### Requirement: Submission feedback

The contact page SHALL tell the visitor whether their message was sent, and
SHALL distinguish a delivery failure from a rate limit.

#### Scenario: Successful send

- **WHEN** the API responds `200`
- **THEN** a success notification is shown to the visitor

#### Scenario: Rate-limited send

- **WHEN** the API responds `429`
- **THEN** an error notification tells the visitor to try again later

#### Scenario: Failed delivery

- **WHEN** the API responds `502` or `503`
- **THEN** an error notification tells the visitor the message could not be sent
- **AND** offers the direct email address as an alternative
