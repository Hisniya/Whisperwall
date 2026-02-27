import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { Lock, Search, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isPostPage = location.pathname === '/post';
  const isLandingPage = location.pathname === '/';

  return (
    <div className="flex h-full grow flex-col min-h-screen">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-white/10 px-4 sm:px-10 py-5 bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity">
          <div className="size-8 flex items-center justify-center bg-primary/20 rounded-lg text-primary">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-tight tracking-[-0.015em] font-display">
            WhisperWall
          </h2>
        </Link>

        {!isPostPage && (
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-text-secondary">
            <Link to="/" className={`hover:text-white transition-colors ${isLandingPage ? 'text-white' : ''}`}>Home</Link>
            <Link to="/feed" className={`hover:text-white transition-colors ${!isLandingPage ? 'text-white' : ''}`}>Confessions</Link>
            <a href="#" className="hover:text-white transition-colors">Guidelines</a>
          </div>
        )}

        <div className="flex gap-3 items-center">
          {isPostPage ? (
            <button 
              onClick={() => navigate(-1)}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-surface-dark hover:bg-border-dark text-white text-sm font-bold leading-normal transition-colors"
            >
              <span className="truncate">Cancel</span>
            </button>
          ) : (
            <>
              <Link 
                to="/post"
                className="flex items-center justify-center gap-2 rounded-full h-10 px-6 bg-primary hover:bg-primary-dark text-white text-sm font-bold leading-normal transition-colors glow-button"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Confess</span>
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      
      {isLandingPage && (
        <footer className="border-t border-border-dark py-8 px-4 sm:px-10 mt-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span className="font-bold text-white">WhisperWall</span>
            </div>
            <p>© {new Date().getFullYear()} WhisperWall. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
