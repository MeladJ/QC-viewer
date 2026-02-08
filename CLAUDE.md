# QC Viewer - Claude Agent Instructions

Visualizer for the Neural DSP Quad Cortex built-in effects, IRs (Impulse Responses), and amp simulations.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Testing**: Vitest + React Testing Library + jsdom
- **Linting**: ESLint 9 (flat config) with TypeScript and React plugins
- **Formatting**: Prettier

## Commands

- `npm run dev` - Start dev server
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check formatting without writing
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run typecheck` - Run TypeScript type checking
- `npm run validate` - Run typecheck + lint + tests (use before committing)

## Project Structure

```
src/
  components/   # React components
  test/         # Test setup and utilities
  types/        # Shared TypeScript types
  App.tsx       # Root application component
  App.test.tsx  # Root component tests
  main.tsx      # Application entry point
  index.css     # Global styles
  App.css       # App component styles
```

## Path Aliases

Use `@/` to import from `src/`. Example: `import { Foo } from "@/components/Foo"`.

## Development Workflow

1. Always run `npm run validate` before committing to ensure type-check, lint, and tests all pass.
2. Write tests for new components in a co-located `*.test.tsx` file.
3. Use Prettier formatting conventions (double quotes, semicolons, trailing commas).
4. Keep components in `src/components/` with one component per file.
