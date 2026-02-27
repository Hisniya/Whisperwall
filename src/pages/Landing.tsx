import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Plus, EyeOff, Shield, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center w-full px-4 sm:px-10 py-20">
      <div className="max-w-4xl w-full flex flex-col items-center text-center gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-dark border border-border-dark text-sm font-medium text-primary-light"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Live Confessions Active
        </motion.div>

        <h1 className="text-5xl sm:text-7xl font-black leading-tight tracking-[-0.033em] text-white font-display">
          Speak <span className="text-primary">Freely</span>.<br />
          Stay <span className="text-accent-cyan">Invisible</span>.
        </h1>

        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed">
          A sanctuary for your deepest thoughts. Unburden yourself in a space designed for total anonymity and freedom.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link 
            to="/feed"
            className="flex items-center justify-center gap-2 rounded-full h-12 px-8 bg-surface-dark hover:bg-border-dark border border-border-dark text-white text-base font-bold transition-colors"
          >
            <Eye className="w-5 h-5" />
            Read Confessions
          </Link>
          <Link 
            to="/post"
            className="flex items-center justify-center gap-2 rounded-full h-12 px-8 bg-primary hover:bg-primary-dark text-white text-base font-bold transition-colors glow-button"
          >
            <Plus className="w-5 h-5" />
            Post a Confession
          </Link>
        </div>
      </div>

      <div className="max-w-6xl w-full mt-32 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Why WhisperWall?</h2>
            <p className="text-text-secondary text-lg max-w-xl">Experience true anonymity in a safe environment designed for expression without judgment.</p>
          </div>
          <a href="#" className="text-primary hover:text-primary-light font-medium flex items-center gap-2 transition-colors">
            Learn more about our mission &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<EyeOff className="w-6 h-6" />}
            title="100% Anonymous"
            description="Your identity is cryptographically secured. We don't track IP addresses or require personal data to post."
            color="text-primary"
            bg="bg-primary/10"
          />
          <FeatureCard 
            icon={<Shield className="w-6 h-6" />}
            title="Secure Encryption"
            description="End-to-end encryption ensures your confessions remain private until you choose to share them with the world."
            color="text-accent-cyan"
            bg="bg-accent-cyan/10"
          />
          <FeatureCard 
            icon={<Users className="w-6 h-6" />}
            title="Community Moderated"
            description="A safe space maintained by the community. Upvote supportive comments and flag harmful content instantly."
            color="text-purple-400"
            bg="bg-purple-400/10"
          />
        </div>
      </div>

      <div className="max-w-4xl w-full mt-32 text-center flex flex-col items-center gap-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-white font-display">Ready to unburden your mind?</h2>
        <p className="text-xl text-text-secondary">Join thousands of others finding solace in sharing. It's free, anonymous, and liberating.</p>
        <Link 
          to="/post"
          className="mt-4 flex items-center justify-center rounded-full h-14 px-10 bg-white text-background-dark text-lg font-bold hover:bg-gray-200 transition-colors glow-button"
        >
          Start Confessing Now
        </Link>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, color, bg }: { icon: ReactNode, title: string, description: string, color: string, bg: string }) {
  return (
    <div className="flex flex-col gap-4 p-8 rounded-2xl glass-card hover:border-primary/50 transition-colors">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ${color}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-text-secondary leading-relaxed">{description}</p>
    </div>
  );
}
