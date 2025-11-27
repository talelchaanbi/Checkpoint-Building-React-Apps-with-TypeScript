import React, { Component } from 'react';

// Class components in TypeScript use generics to type Props and State.
// Step 1: Define props and state interfaces.
interface CounterProps {
  // No props required for this example, but we declare the interface
  // to show how to type props for class components.
}

interface CounterState {
  count: number;
}

// Step 2: Extend React.Component with the props and state types.
class Counter extends Component<CounterProps, CounterState> {
  // Step 3: Initialize typed state.
  state: CounterState = {
    count: 0,
  };

  // Step 4: Use an arrow function so `this` is correctly bound.
  // Annotate the return type as `void` since the method doesn't return.
  increment = (): void => {
    // Use the updater form of setState for safety when depending on
    // the previous state value.
    this.setState(prevState => ({ count: prevState.count + 1 }));
  };

  // Step 5: Render uses the typed state.
  render() {
    return (
      <div className="counter">
        <p className="counter-value">Count: <span>{this.state.count}</span></p>
        <button className="btn" onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
