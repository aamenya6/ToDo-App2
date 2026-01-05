# Todo App

A simple, todo application built with React and Redux Toolkit. It demonstrates a small, component-driven architecture and a lightweight Redux slice for managing a todo list in a predictable way.

## Key features

- Add new tasks with a title.
- Display tasks in a list with simple controls.
- Remove tasks.
- State management implemented with Redux Toolkit (`createSlice`).

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open the app in your browser at http://localhost:3000 (Create React App default).

## Project structure (important files)

- `src/` — Application source code.
  - `src/components/AddTask.js` — Form and input for creating todos.
  - `src/components/ListTask.js` — Renders the list of todos.
  - `src/components/Task.js` — Single task item component.
  - `src/redux/store.js` — Redux store configuration.
  - `src/redux/todoSlice.js` — `createSlice` with reducers and actions for todos.

## Development notes

- This project uses functional React components and hooks (e.g., `useSelector`, `useDispatch`).
- Linting/formatting: Use your editor settings or add ESLint/Prettier if desired.

## License

Copyright <2025> <Abel Nyarunda>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
