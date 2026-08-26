import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Inline card (for a section) instead of a full-screen takeover. */
  inline?: boolean;
  /** What broke, for the message — e.g. "today's case" or "this game". */
  label?: string;
}

interface State {
  error: Error | null;
}

/**
 * Catches render/lifecycle errors so one bad component — including a malformed
 * month/data file edited by a content author — shows a graceful fallback
 * instead of white-screening the whole app. Error boundaries must be classes.
 * Styled with the app palette directly, since it sits above the theme context.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Surfaces in the console for debugging; no external reporting.
    console.error('MediCAT caught an error:', error, info.componentStack);
  }

  private reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;

    const what = this.props.label ?? 'the app';

    if (this.props.inline) {
      return (
        <div className="rounded-[2rem] p-8 text-center" style={{ backgroundColor: '#233029', color: '#E6EDE5' }} role="alert">
          <div className="text-4xl mb-2" aria-hidden="true">🩺</div>
          <p className="font-black text-white">Something went wrong loading {what}.</p>
          <p className="text-sm mt-1 opacity-70">The rest of the clinic is still open.</p>
          <button onClick={this.reset}
            className="mt-5 rounded-full px-6 py-2.5 font-bold text-[#20302A]" style={{ backgroundColor: '#D4AF37' }}>
            Try again
          </button>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-4"
        style={{ background: 'linear-gradient(160deg, #F5F3EC, #E6EDE5)' }} role="alert">
        <div className="w-full max-w-md rounded-[2.5rem] p-10 text-center shadow-2xl border-2"
          style={{ backgroundColor: '#233029', borderColor: '#D4AF3780' }}>
          <div className="text-5xl mb-3" aria-hidden="true">🩺</div>
          <h1 className="text-2xl font-black text-white">The clinic hit a snag.</h1>
          <p className="text-sm mt-2 mb-6" style={{ color: '#E6EDE5', opacity: 0.75 }}>
            An unexpected error interrupted {what}. Your saved progress is safe — reloading usually clears it.
          </p>
          <button onClick={() => { this.reset(); if (typeof window !== 'undefined') window.location.reload(); }}
            className="rounded-full px-8 py-3.5 font-bold text-[#20302A] shadow-lg" style={{ backgroundColor: '#D4AF37' }}>
            Reload the app
          </button>
        </div>
      </div>
    );
  }
}
