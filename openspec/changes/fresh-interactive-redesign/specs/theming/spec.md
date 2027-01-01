# Theming — Delta

## MODIFIED Requirements

### Requirement: Single source of colour truth

All theme colours SHALL be declared as CSS custom properties under `html.light`
and `html.dark` in `globals.css`, SHALL be exposed to Tailwind through an
`@theme inline` block in the same file, and components SHALL consume them by
token name.

#### Scenario: Adding a component that needs a surface colour

- **WHEN** a new component uses `bg-card`, `border-border` or another token
  utility
- **THEN** the utility is present in the built stylesheet and reads the live
  custom property
- **AND** it renders correctly in both themes without further changes
