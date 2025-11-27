import React from 'react';

// Step 1: Define the props shape using a TypeScript interface.
// This makes the component's expected inputs explicit and helps the
// editor and TypeScript catch incorrect usages at compile time.
interface GreetingProps {
  // The `name` prop should always be a string.
  name: string;
}

// Step 2: Use React.FC (Function Component) with the props interface.
// React.FC provides typing for `children` and the component signature.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // The prop `name` is typed, so TypeScript will enforce using a string.
  return (
    <div className="greeting">
      <span className="greeting-text">Hello, <strong>{name}</strong>!</span>
    </div>
  );
};

// Step 3: Export the typed component as default.
export default Greeting;
