# Web Performance — Delta

## ADDED Requirements

### Requirement: Pointer-linked lighting is a progressive enhancement

Effects that follow the pointer SHALL be driven by CSS custom properties written
from a single passive listener, SHALL animate nothing from script, and SHALL be
absent on devices without a fine, hovering pointer.

#### Scenario: Hovering a card with a mouse

- **WHEN** a fine pointer moves over a `[data-glow]` element
- **THEN** only `--glow-x` and `--glow-y` change on that element
- **AND** the visible effect is a CSS gradient that reads them

#### Scenario: Opening the site on a phone

- **GIVEN** a device whose primary pointer is coarse
- **WHEN** any page loads
- **THEN** no pointer listener is attached
- **AND** every card renders in its static state

### Requirement: Reading progress uses the root scroll timeline

The reading-progress line SHALL be driven by `animation-timeline: scroll(root)`
and SHALL be hidden where scroll timelines are unsupported or reduced motion is
requested.

#### Scenario: Reduced-motion visitor

- **GIVEN** the OS reports `prefers-reduced-motion: reduce`
- **WHEN** any page renders
- **THEN** the progress line is not displayed
