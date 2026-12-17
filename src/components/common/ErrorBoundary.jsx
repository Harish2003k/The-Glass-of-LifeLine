import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Runtime Diagnostic Caught by ErrorBoundary:", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-mono">
          <div className="max-w-2xl w-full p-8 rounded-3xl bg-slate-900 border border-rose-500/40 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <h1 className="text-xl font-bold text-rose-400">Application Diagnostic Alert</h1>
            </div>
            <p className="text-sm text-slate-300">
              The Glass Lifeline encountered a component runtime exception:
            </p>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-rose-300 overflow-x-auto">
              {this.state.error?.toString() || "Unknown Error"}
            </div>
            {this.state.errorInfo?.componentStack && (
              <pre className="p-3 bg-slate-950/60 rounded-xl text-[11px] text-slate-500 overflow-x-auto max-h-40">
                {this.state.errorInfo.componentStack}
              </pre>
            )}
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
