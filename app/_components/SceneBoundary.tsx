"use client";

import { Component, type ReactNode } from "react";

/**
 * Keeps a WebGL failure (old GPU, disabled hardware acceleration) from taking
 * the whole page down: the 3D scene simply disappears and everything else works.
 */
export default class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
