import { Component } from "react";

// Catches lazy-chunk load failures and render errors so the page never breaks.
export default class OrbBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
