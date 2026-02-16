import React from "react";
import Header from "./components/Header";
import DemoShowcase from "./components/DemoShowcase";
import "./styles/app.scss";
import SideNav from "./components/SideNav";

type ErrorBoundaryState = {
  hasError: boolean;
  message?: string;
};

class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message = error instanceof Error ? error.message : String(error);
    return { hasError: true, message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Render error</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>{this.state.message}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  return (
    <div className="app-root">
      <Header />
      <div className="app-layout">
        <SideNav />
        <main className="app-main">
          <DemoShowcase />
        </main>
      </div>
    </div>
  );
};

export default App;
