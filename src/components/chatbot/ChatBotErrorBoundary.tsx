import React from 'react';

interface State {
  hasError: boolean;
}

/**
 * Wraps ChatBot so that any unexpected runtime error is caught here
 * instead of propagating up and blanking the whole page.
 */
export class ChatBotErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('[ChatBot] Uncaught error:', error);
  }

  render() {
    // On error simply render nothing — the rest of the page is unaffected.
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
