import { useState, FormEvent } from 'react';
import { Quote, Sparkles, Smile, Frown, Heart, Megaphone, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_CONFESSIONS } from './Feed';
import { supabase } from '../lib/supabase';

const MOODS = [
  { id: 'funny', label: 'Funny', icon: <Smile className="w-5 h-5" />, activeClass: 'bg-primary border-primary-light text-white' },
  { id: 'sad', label: 'Sad', icon: <Frown className="w-5 h-5" />, activeClass: 'bg-blue-600 border-blue-400 text-white' },
  { id: 'crush', label: 'Crush', icon: <Heart className="w-5 h-5" />, activeClass: 'bg-pink-600 border-pink-400 text-white' },
  { id: 'rant', label: 'Rant', icon: <Megaphone className="w-5 h-5" />, activeClass: 'bg-orange-600 border-orange-400 text-white' },
  { id: 'secret', label: 'Deep Secret', icon: <EyeOff className="w-5 h-5" />, activeClass: 'bg-purple-900 border-purple-600 text-white' },
];

const MOOD_CONFIG = {
  funny: { tag: 'Funny', color: 'bg-blue-900/50 text-blue-300 border-blue-700', avatar: 'bg-gradient-to-br from-cyan-400 to-blue-600' },
  sad: { tag: 'Sad', color: 'bg-indigo-900/50 text-indigo-300 border-indigo-700', avatar: 'bg-gradient-to-br from-indigo-400 to-violet-600' },
  crush: { tag: 'Crush', color: 'bg-pink-900/50 text-pink-300 border-pink-700', avatar: 'bg-gradient-to-br from-pink-400 to-rose-600' },
  rant: { tag: 'Rant', color: 'bg-orange-900/50 text-orange-300 border-orange-700', avatar: 'bg-gradient-to-br from-amber-400 to-orange-600' },
  secret: { tag: 'Deep Secret', color: 'bg-purple-900/50 text-purple-300 border-purple-700', avatar: 'bg-gradient-to-br from-purple-400 to-purple-600' },
};

export default function Post() {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !mood || isSubmitting) return;
    
    setIsSubmitting(true);

    try {
      // Insert into Supabase
      const { error } = await supabase
        .from('confessions')
        .insert([
          { confession: content.trim(), like: 0 }
        ]);

      if (error) {
        console.error('Error inserting confession:', error);
      }
    } catch (err) {
      console.error('Failed to post confession:', err);
    }

    // Still update local storage for fallback/immediate feedback
    const saved = localStorage.getItem('whisperwall_confessions');
    let currentConfessions = INITIAL_CONFESSIONS;
    if (saved) {
      try {
        currentConfessions = JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }

    const moodConfig = MOOD_CONFIG[mood as keyof typeof MOOD_CONFIG] || MOOD_CONFIG.secret;

    const newConfession = {
      id: Date.now(),
      author: 'Anonymous User',
      time: 'Just now',
      tag: moodConfig.tag,
      tagColor: moodConfig.color,
      content: content.trim(),
      reactions: { heart: 0, smile: 0, frown: 0, skull: 0 },
      userReactions: { heart: false, smile: false, frown: false, skull: false },
      avatar: moodConfig.avatar
    };

    const updatedConfessions = [newConfession, ...currentConfessions];
    localStorage.setItem('whisperwall_confessions', JSON.stringify(updatedConfessions));

    setIsSubmitting(false);
    navigate('/feed');
  };

  return (
    <div className="flex flex-1 justify-center py-5 sm:px-4 lg:px-40">
      <div className="flex flex-col w-full max-w-[800px] flex-1 px-4 sm:px-10 gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em] font-display">
            Post a Confession
          </h1>
          <p className="text-text-secondary text-lg font-normal leading-normal">
            Share your deepest secrets anonymously. No one will know it's you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent-cyan rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
            <div className="relative flex flex-col glass-card rounded-xl p-1">
              <label className="sr-only" htmlFor="confession">Your Confession</label>
              <textarea 
                id="confession" 
                value={content}
                onChange={(e) => setContent(e.target.value.slice(0, 280))}
                className="w-full resize-none border-0 bg-transparent text-white placeholder:text-text-secondary text-lg sm:text-xl font-normal leading-relaxed p-6 min-h-[240px] focus:ring-0 focus:outline-none" 
                placeholder="What's living rent-free in your head?"
              />
              <div className="flex justify-between items-center px-6 pb-4 pt-2 border-t border-border-dark">
                <div className="flex gap-2 text-primary">
                  <Quote className="w-5 h-5" />
                </div>
                <p className="text-text-secondary text-sm font-medium">{content.length}/280</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <label className="text-white text-xs font-bold uppercase tracking-wider">Select a Mood</label>
            <div className="flex flex-wrap gap-3">
              {MOODS.map((m) => (
                <label key={m.id} className="cursor-pointer group">
                  <input 
                    type="radio" 
                    name="mood" 
                    value={m.id} 
                    checked={mood === m.id}
                    onChange={() => setMood(m.id)}
                    className="peer sr-only" 
                  />
                  <div className={`flex h-10 items-center justify-center gap-x-2 rounded-full border transition-all pl-3 pr-5 ${mood === m.id ? m.activeClass : 'bg-surface-dark/50 border-transparent hover:bg-border-dark text-text-secondary'}`}>
                    <span className="group-hover:scale-110 transition-transform">{m.icon}</span>
                    <span className="text-sm font-medium">{m.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit"
              disabled={!content.trim() || !mood || isSubmitting}
              className="relative w-full group overflow-hidden rounded-full p-[1px] disabled:opacity-50 disabled:cursor-not-allowed glow-button"
            >
              <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#8b5cf6_0%,#22d3ee_50%,#8b5cf6_100%)]"></span>
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-primary hover:bg-primary-dark transition-colors px-8 py-4 text-white font-bold text-lg backdrop-blur-3xl">
                <span className="flex items-center gap-2">
                  {isSubmitting ? 'Releasing...' : 'Release into the void'}
                  <Sparkles className={`w-5 h-5 ${isSubmitting ? 'animate-spin' : 'animate-pulse'}`} />
                </span>
              </span>
            </button>
            <p className="text-center text-text-secondary text-xs mt-4">
              By posting, you agree to our <a className="underline hover:text-primary" href="#">Community Guidelines</a>. Your IP is not stored.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
