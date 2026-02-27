import { useState, ReactNode, useEffect } from 'react';
import { Flag, Heart, Smile, Frown, Skull, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

export const INITIAL_CONFESSIONS = [
  {
    id: 1,
    author: 'Anonymous Ghost',
    time: '2 hours ago',
    tag: 'Overthinking',
    tagColor: 'bg-purple-900/50 text-purple-300 border-purple-700',
    content: "I accidentally called my boss 'mom' during the Zoom meeting today. Everyone went silent for 5 seconds. I want to disappear into a black hole immediately.",
    reactions: { heart: 124, smile: 45, frown: 2, skull: 8 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-blue-400 to-purple-600'
  },
  {
    id: 2,
    author: 'Midnight Whisperer',
    time: '5 hours ago',
    tag: 'Confession',
    tagColor: 'bg-teal-900/50 text-teal-300 border-teal-700',
    content: "I still have the hoodie my ex gave me 4 years ago. I tell everyone I bought it at a thrift store because it's genuinely the most comfortable thing I own.",
    reactions: { heart: 892, smile: 12, frown: 156, skull: 0 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-emerald-400 to-teal-600'
  },
  {
    id: 3,
    author: 'Void Caller',
    time: 'Yesterday',
    tag: 'Rant',
    tagColor: 'bg-red-900/50 text-red-300 border-red-700',
    content: "Why is it so hard for people to use turn signals? It's literally right there by your hand. You don't even have to look at it. Just flick it.",
    reactions: { heart: 34, smile: 5, frown: 12, skull: 89 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-orange-400 to-red-600'
  },
  {
    id: 4,
    author: 'Silent Echo',
    time: '2 days ago',
    tag: 'Secret',
    tagColor: 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
    content: "I pretend I don't know how to fix the printer at work so nobody asks me to do it. I used to be IT support in my last job.",
    reactions: { heart: 2405, smile: 542, frown: 3, skull: 12 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-yellow-400 to-orange-600'
  },
  {
    id: 5,
    author: 'Lost Wanderer',
    time: '3 days ago',
    tag: 'Funny',
    tagColor: 'bg-blue-900/50 text-blue-300 border-blue-700',
    content: "I told my gym trainer I was eating healthy. I didn't mention that my definition of a balanced diet is a slice of pizza in each hand.",
    reactions: { heart: 512, smile: 1204, frown: 1, skull: 45 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-cyan-400 to-blue-600'
  },
  {
    id: 6,
    author: 'Shadow Walker',
    time: '4 days ago',
    tag: 'Confession',
    tagColor: 'bg-pink-900/50 text-pink-300 border-pink-700',
    content: "I buy expensive books to look smart on Zoom calls, but I actually just read fanfiction on my phone all night.",
    reactions: { heart: 890, smile: 340, frown: 12, skull: 5 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-pink-400 to-rose-600'
  },
  {
    id: 7,
    author: 'Neon Dreamer',
    time: '5 days ago',
    tag: 'Rant',
    tagColor: 'bg-orange-900/50 text-orange-300 border-orange-700',
    content: "Stop sending voice notes that are longer than 30 seconds. If it's a podcast, upload it to Spotify. I don't have time for this.",
    reactions: { heart: 120, smile: 45, frown: 890, skull: 230 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-amber-400 to-orange-600'
  },
  {
    id: 8,
    author: 'Quiet Observer',
    time: '1 week ago',
    tag: 'Secret',
    tagColor: 'bg-indigo-900/50 text-indigo-300 border-indigo-700',
    content: "I know my roommate is eating my snacks, so I started buying the spicy versions of everything. The coughing fits at 2 AM are my revenge.",
    reactions: { heart: 3400, smile: 5600, frown: 2, skull: 890 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-indigo-400 to-violet-600'
  },
  {
    id: 9,
    author: 'Digital Nomad',
    time: '1 week ago',
    tag: 'Overthinking',
    tagColor: 'bg-emerald-900/50 text-emerald-300 border-emerald-700',
    content: "Did I lock the door? I checked it three times, but what if someone picked the lock while I was walking to my car? Should I go back?",
    reactions: { heart: 450, smile: 120, frown: 340, skull: 12 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-emerald-400 to-green-600'
  },
  {
    id: 10,
    author: 'Coffee Addict',
    time: '2 weeks ago',
    tag: 'Funny',
    tagColor: 'bg-rose-900/50 text-rose-300 border-rose-700',
    content: "I said 'you too' when the waiter told me to enjoy my meal. I haven't been back to that restaurant in 3 years.",
    reactions: { heart: 8900, smile: 12000, frown: 45, skull: 3400 },
    userReactions: { heart: false, smile: false, frown: false, skull: false },
    avatar: 'bg-gradient-to-br from-rose-400 to-red-600'
  }
];

const FILTERS = [
  { id: 'all', label: 'All', icon: null },
  { id: 'trending', label: 'Trending', icon: '🔥' },
  { id: 'funny', label: 'Funny', icon: '😂' },
  { id: 'overthinking', label: 'Overthinking', icon: '🤔' },
  { id: 'secret', label: 'Secret', icon: '🤫' },
];

export default function Feed() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [confessions, setConfessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConfessions();
  }, []);

  const fetchConfessions = async () => {
    try {
      const { data, error } = await supabase
        .from('confessions')
        .select('*')
        .order('id', { ascending: false })
        .limit(50);
        
      if (error) throw error;

      if (data && data.length > 0) {
        const mappedData = data.map((item: any, index: number) => {
          // Map the simple schema to our rich UI
          const tags = ['Confession', 'Secret', 'Funny', 'Overthinking', 'Rant'];
          const colors = [
            'bg-purple-900/50 text-purple-300 border-purple-700',
            'bg-teal-900/50 text-teal-300 border-teal-700',
            'bg-blue-900/50 text-blue-300 border-blue-700',
            'bg-pink-900/50 text-pink-300 border-pink-700',
            'bg-orange-900/50 text-orange-300 border-orange-700'
          ];
          const avatars = [
            'bg-gradient-to-br from-blue-400 to-purple-600',
            'bg-gradient-to-br from-emerald-400 to-teal-600',
            'bg-gradient-to-br from-cyan-400 to-blue-600',
            'bg-gradient-to-br from-pink-400 to-rose-600',
            'bg-gradient-to-br from-amber-400 to-orange-600'
          ];
          
          const deterministicIndex = (item.id || index) % 5;
          
          return {
            id: item.id || index,
            author: 'Anonymous User',
            time: 'Recently',
            tag: tags[deterministicIndex],
            tagColor: colors[deterministicIndex],
            content: item.confession,
            reactions: { heart: item.like || 0, smile: 0, frown: 0, skull: 0 },
            userReactions: { heart: false, smile: false, frown: false, skull: false },
            avatar: avatars[deterministicIndex]
          };
        });
        setConfessions(mappedData);
      } else {
        setConfessions(INITIAL_CONFESSIONS);
      }
    } catch (error) {
      console.error('Error fetching confessions:', error);
      // Fallback to local data if Supabase is not configured yet
      const saved = localStorage.getItem('whisperwall_confessions');
      if (saved) {
        try {
          setConfessions(JSON.parse(saved));
        } catch (e) {
          setConfessions(INITIAL_CONFESSIONS);
        }
      } else {
        setConfessions(INITIAL_CONFESSIONS);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReaction = async (confessionId: number, reactionType: string) => {
    // Optimistic UI update
    let newLikeCount = 0;
    
    setConfessions(prev => prev.map(confession => {
      if (confession.id === confessionId) {
        const isCurrentlyReacted = confession.userReactions[reactionType as keyof typeof confession.userReactions];
        const change = isCurrentlyReacted ? -1 : 1;
        
        if (reactionType === 'heart') {
          newLikeCount = confession.reactions.heart + change;
        }

        return {
          ...confession,
          reactions: {
            ...confession.reactions,
            [reactionType]: confession.reactions[reactionType as keyof typeof confession.reactions] + change
          },
          userReactions: {
            ...confession.userReactions,
            [reactionType]: !isCurrentlyReacted
          }
        };
      }
      return confession;
    }));

    // Sync to Supabase if it's the 'heart' reaction (which maps to 'like' column)
    if (reactionType === 'heart') {
      try {
        await supabase
          .from('confessions')
          .update({ like: newLikeCount })
          .eq('id', confessionId);
      } catch (error) {
        console.error('Error updating like:', error);
      }
    }
  };

  const filteredConfessions = confessions.filter(c => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'trending') {
      const total = c.reactions.heart + c.reactions.smile + c.reactions.frown + c.reactions.skull;
      return total > 1000;
    }
    if (activeFilter === 'secret') return c.tag === 'Secret' || c.tag === 'Deep Secret';
    return c.tag.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-10 py-10 relative">
      <div className="max-w-3xl w-full flex flex-col gap-8">
        <h1 className="text-4xl sm:text-5xl font-black text-white font-display">Latest Whispers</h1>
        
        <div className="flex flex-wrap gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors border ${
                activeFilter === filter.id 
                  ? 'bg-primary text-white border-primary-light' 
                  : 'bg-surface-dark text-text-secondary border-border-dark hover:bg-border-dark hover:text-white'
              }`}
            >
              {filter.icon && <span>{filter.icon}</span>}
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
          ) : filteredConfessions.length > 0 ? (
            filteredConfessions.map((confession, index) => (
              <motion.div 
                key={confession.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 hover:border-primary/30"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${confession.avatar} shadow-inner`} />
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{confession.author}</span>
                      <span className="text-xs text-text-secondary">{confession.time}</span>
                    </div>
                  </div>
                  <button className="text-text-secondary hover:text-white transition-colors">
                    <Flag className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <span className={`inline-flex self-start px-3 py-1 rounded-full text-xs font-bold border ${confession.tagColor}`}>
                    {confession.tag}
                  </span>
                  <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium">
                    {confession.content}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-2 pt-6 border-t border-border-dark">
                  <ReactionButton 
                    icon={<Heart className="w-5 h-5" />} 
                    count={confession.reactions.heart} 
                    isActive={confession.userReactions.heart}
                    onClick={() => handleReaction(confession.id, 'heart')}
                    activeColor="text-pink-500"
                  />
                  <ReactionButton 
                    icon={<Smile className="w-5 h-5" />} 
                    count={confession.reactions.smile} 
                    isActive={confession.userReactions.smile}
                    onClick={() => handleReaction(confession.id, 'smile')}
                    activeColor="text-yellow-500"
                  />
                  <ReactionButton 
                    icon={<Frown className="w-5 h-5" />} 
                    count={confession.reactions.frown} 
                    isActive={confession.userReactions.frown}
                    onClick={() => handleReaction(confession.id, 'frown')}
                    activeColor="text-blue-500"
                  />
                  <ReactionButton 
                    icon={<Skull className="w-5 h-5" />} 
                    count={confession.reactions.skull} 
                    isActive={confession.userReactions.skull}
                    onClick={() => handleReaction(confession.id, 'skull')}
                    activeColor="text-purple-500"
                  />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-text-secondary">
              No confessions found. Be the first to share!
            </div>
          )}
        </div>
        
        {!loading && (
          <div className="flex justify-center py-8">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          </div>
        )}
      </div>

      <Link 
        to="/post"
        className="fixed bottom-8 right-8 xl:right-32 flex items-center justify-center gap-2 rounded-full h-14 px-8 bg-primary hover:bg-primary-dark text-white text-lg font-bold transition-transform hover:scale-105 glow-button z-50"
      >
        <Plus className="w-6 h-6" />
        Confess
      </Link>
    </div>
  );
}

function ReactionButton({ 
  icon, 
  count, 
  isActive, 
  onClick,
  activeColor
}: { 
  icon: ReactNode; 
  count: number; 
  isActive: boolean; 
  onClick: () => void;
  activeColor: string;
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 transition-colors group ${isActive ? activeColor : 'text-text-secondary hover:text-white'}`}
    >
      <span className={`group-hover:scale-110 transition-transform ${isActive ? 'scale-110' : ''}`}>
        {icon}
      </span>
      <span className="font-medium">{count.toLocaleString()}</span>
    </button>
  );
}
