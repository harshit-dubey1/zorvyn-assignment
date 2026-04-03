import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class RootErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            padding: 24,
            fontFamily: "system-ui, sans-serif",
            background: "#fef2f2",
            color: "#991b1b",
          }}
        >
          <h1 style={{ fontSize: "1.25rem" }}>Something went wrong</h1>
          <pre
            style={{
              marginTop: 16,
              padding: 16,
              background: "#fff",
              overflow: "auto",
              fontSize: 12,
            }}
          >
            {this.state.error.message}
          </pre>
          <p style={{ marginTop: 16, color: "#64748b" }}>
            Open the browser console (F12) for the full stack trace.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
