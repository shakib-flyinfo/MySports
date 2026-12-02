import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { Home } from './pages/Home/Home';
import { SettingsPage } from './pages/Profile/Settings';
import { Matches } from './pages/Matches/Matches';
import { Teams } from './pages/Teams/Teams';
import { Competitions } from './pages/Competitions/Competitions';
import { News } from './pages/News/News';
import { MatchDetails } from './pages/MatchDetails/MatchDetails';
import { TeamDetails } from './pages/Teams/TeamDetails';
import { SportsPage } from './pages/Sports/SportsPage';
import { LiveScores } from './pages/LiveScores/LiveScores';
import { Auth } from './pages/Auth/Auth';
import { Profile } from './pages/Profile/Profile';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#0A0A0A] text-white border-t-4 border-[#E11D2E]">
          <span className="inline-block px-2.5 py-1 mb-3 text-[11px] font-extrabold uppercase tracking-widest bg-[#E11D2E] text-white rounded-[2px]">
            Broadcast Error
          </span>
          <h2 className="font-broadcast text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-2">
            App Failed to Load
          </h2>
          <p className="text-sm text-neutral-400 mb-6 break-words max-w-md">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-broadcast-primary px-5 py-2.5 text-xs cursor-pointer"
          >
            Reload App
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#E11D2E] selection:text-white">
        <Navbar />
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/live" element={<LiveScores />} />
            <Route path="/match" element={<Matches />} />
            <Route path="/team" element={<Teams />} />
            <Route path="/competitions" element={<Competitions />} />
            <Route path="/news" element={<News />} />
            {/* <Route path="/profile/settings" element={<SettingsPage />} /> */}
            <Route path="/match/:id" element={<MatchDetails />} />
            <Route path="/team/:id" element={<TeamDetails />} />
            <Route path="/sports" element={<SportsPage />} />
            <Route path="/auth/signin" element={<Auth mode="signin" />} />
            <Route path="/auth/signup" element={<Auth mode="signup" />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/settings" element={<SettingsPage />} />
          </Routes>
        </main>
        <Footer />
        <MobileNav />
      </div>
    </ErrorBoundary>
  );
}

export default App;