# Checkpoint: Convert React components to TypeScript

This checkpoint includes TypeScript versions of the two provided components and a short description of the steps taken.

Files added:
- `src/components/Greeting.tsx` — functional component converted to TypeScript
- `src/components/Counter.tsx` — class component converted to TypeScript

Conversion steps (high level):

1. Rename files to use the `.tsx` extension.
   - JSX in TypeScript files requires the `.tsx` extension so the compiler
     can parse JSX.

2. Define `interface`s for props and state.
   - For `Greeting` we declared `interface GreetingProps { name: string; }`.
   - For `Counter` we declared `interface CounterProps {}` and
     `interface CounterState { count: number; }`.

3. Add explicit types to components and methods.
   - For function components use `React.FC<Props>`.
   - For class components extend `React.Component<Props, State>`.
   - Type event handlers and other methods (e.g., `increment = (): void => {}`).

4. Use safe `setState` patterns.
   - Use the updater form `this.setState(prev => ({ count: prev.count + 1 }))`.

5. Provide comments so the code is easy to follow for learners.

Local test / setup notes

If this project is not yet TypeScript-enabled, you can add TypeScript and the
necessary React types with these commands:

```bash
# Install TypeScript and React types
npm install --save-dev typescript @types/react @types/react-dom

# (Optional) initialize a basic tsconfig.json
npx tsc --init
```

To type-check your files without a full build you can run:

```bash
npx tsc --noEmit
```

If you're using Create React App, convert the project to TypeScript by
renaming files to `.tsx` and installing `typescript` and `@types/*` packages.

Next steps (optional)

- Integrate these files into the app by importing them where needed, e.g.: `import Greeting from './src/components/Greeting'`.
- Add PropTypes removal if migrating from PropTypes.
- Add ESLint + TypeScript rules for enforced typing style.
