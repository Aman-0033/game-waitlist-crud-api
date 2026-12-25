import { Component } from 'react';
import { AlertIcon } from './Icons.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.handleReload = this.handleReload.bind(this);
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally avoid logging user data or sensitive state.
  }

  handleReload() {
    window.location.reload();
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="fatal-fallback">
          <div className="fatal-fallback__card" role="alert">
            <div className="empty-state__icon">
              <AlertIcon />
            </div>
            <h1 className="fatal-fallback__title">Something went wrong</h1>
            <p className="empty-state__description">
              The waitlist console encountered an unexpected issue. Please reload the page to
              continue.
            </p>
            <button type="button" className="btn btn--primary" onClick={this.handleReload}>
              Reload page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
