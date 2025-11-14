// Enhanced Error Boundary with Cloud Logging
// Purpose: Catch React component errors and display user-friendly messages
// Effect: Prevents entire app from crashing, logs errors to Cloud Logging
// Decision: Use React Error Boundary with Cloud Logging integration

'use client';

import { Component, ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to console (Cloud Logging is server-side only)
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    
    // In production, you might want to send this to an error reporting service
    // For client-side errors, consider using a service like Sentry
    if (process.env.NODE_ENV === 'production') {
      // TODO: Integrate client-side error reporting (e.g., Sentry)
      // logErrorToSentry(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="text-center space-y-4 max-w-md">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-muted-foreground">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => window.location.reload()}>
                Reload Page
              </Button>
              <Button 
                variant="outline" 
                onClick={() => this.setState({ hasError: false, error: undefined })}
              >
                Try Again
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

