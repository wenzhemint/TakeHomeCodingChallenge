# Take Home Coding Challenge

A React implementation of a reusable Tab Panel component. The panel lets users switch between tabs and dynamically renders a modular `Heading` and `Paragraph` for the selected tab.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run the unit tests:

```bash
npm run test:run
```

Build for production:

```bash
npm run build
```

## Approach

The UI is split into small, reusable components:

- `Heading` renders semantic heading text and can be reused with different heading levels.
- `Paragraph` renders body copy with shared styling.
- `TabPanel` owns the selected tab state, exposes a data-driven tab API, and renders the selected tab content through the reusable text components.

The styling follows the supplied reference with a pale blue presentation area, centered intro content, segmented tabs, and an active blue underline. The tab controls use ARIA tab roles and selected state so the component is accessible and easy to test.

## Testing

Unit tests are included with Vitest and React Testing Library. They verify that the default tab renders correctly and that selecting a different tab updates the heading and paragraph.
