import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode }
interface State { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen bg-bg">
          <div className="bg-surface rounded-xl shadow-lg p-8 max-w-sm text-center border border-line">
            <div className="text-3xl mb-3">⚠️</div>
            <h1 className="font-semibold text-ink text-lg mb-2">Something went wrong</h1>
            <p className="text-sm text-muted mb-5">An unexpected error occurred. Contact your administrator if this keeps happening.</p>
            <button onClick={this.handleReload} className="bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-4 py-2 rounded-lg">
              Return to Overview
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
