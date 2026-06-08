import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-creamy-base p-4 text-center">
          <div className="w-20 h-20 bg-hearth-warmth/10 text-hearth-warmth rounded-full flex items-center justify-center mb-6">
            <AlertTriangle size={40} />
          </div>
          <h2 className="font-playfair font-bold text-3xl mb-4 text-charcoal-comfort">Something went wrong.</h2>
          <p className="font-inter text-charcoal-comfort/60 mb-10 max-w-md">
            We encountered an unexpected error. Please try refreshing the page or head back to the shop to continue browsing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.location.reload()}
              className="bg-hearth-warmth text-white font-nunito font-bold px-8 py-3 rounded-button hover:bg-hearth-warmth/90 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <RefreshCw size={18} />
              Refresh Page
            </button>
            <Link 
              to="/" 
              className="bg-white text-charcoal-comfort border border-charcoal-comfort/10 font-nunito font-bold px-8 py-3 rounded-button hover:bg-creamy-base transition-all flex items-center justify-center"
              onClick={() => this.setState({ hasError: false })}
            >
              Return Home
            </Link>
          </div>
        </div>
      );
    }

    return this.children;
  }
}

export default ErrorBoundary;
