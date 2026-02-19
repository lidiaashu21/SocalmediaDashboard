import React from "react";
export class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <h2>Something broke 😩😩😩</h2>;
    return this.props.children;
  }
}
