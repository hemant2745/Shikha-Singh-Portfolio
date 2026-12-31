import React, { Component } from 'react';

/**
 * Graceful fallback boundary around WebGL Canvas scenes so devices without
 * WebGL support render the styled CSS 3D fallback cleanly without errors.
 */
export class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
