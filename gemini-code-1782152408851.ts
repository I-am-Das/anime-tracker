// components/AnimeCard.tsx
import Image from 'next/image';
import { Star } from 'lucide-react';

interface AnimeCardProps {
  anime: any;
  onOpenModal: (anime: any) => void;
}

export default function AnimeCard({ anime, onOpenModal }: AnimeCardProps) {
  return (
    <div 
      onClick={() => onOpenModal(anime)}
      className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.03] hover:border-purple-500/50 transition-all duration-300 shadow-lg group"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img 
          src={anime.images?.jpg?.large_image_url || anime.image_url} 
          alt={anime.title}
          className="w-full h-full object-cover group-hover:brightness-75 transition-all"
        />
        {anime.score && (
          <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-1 text-xs text-amber-400 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> {anime.score}
          </div>
        )}
      </div>
      <div className="p-3">
        <h4 className="text-sm font-semibold truncate text-slate-200 group-hover:text-purple-400 transition-colors">
          {anime.title}
        </h4>
        <p className="text-xs text-slate-400 mt-1 truncate">
          {anime.genres?.map((g: any) => g.name).join(', ') || 'Anime'}
        </p>
      </div>
    </div>
  );
}