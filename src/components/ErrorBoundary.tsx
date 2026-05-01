import { Component, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-off-white px-4">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h1 className="text-2xl font-black text-ink mb-3">Something went wrong</h1>
            <p className="text-body mb-6 leading-relaxed">
              We hit an unexpected error. Please refresh the page to try again. If the problem persists, call us at{' '}
              <a href="tel:4175719030" className="text-safety-orange font-semibold hover:underline">
                (417) 571-9030
              </a>
              .
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-safety-orange hover:bg-orange-hover text-white font-bold rounded-lg tracking-wide transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
