'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';
import Image from 'next/image';

export type MemoryItem = {
  id: string;
  type: 'image' | 'video';
  src: string;
  description: string;
  width: number;
  height: number;
};

interface MemoryGalleryProps {
  items: MemoryItem[];
}

export default function MemoryGallery({ items }: MemoryGalleryProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedItem = items.find((item) => item.id === selectedId);

  return (
    <div className="mx-auto w-full">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <motion.div
            layoutId={`card-${item.id}`}
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-white/5 transition-all hover:border-white/20"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
          >
            {item.type === 'video' ? (
              <div className="relative h-full w-full bg-black/40">
                <video
                  src={item.src}
                  className="h-full w-full object-cover opacity-60"
                  muted
                  playsInline
                  preload="metadata"
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <Play className="h-12 w-12 text-white opacity-80 transition-transform group-hover:scale-110" />
                </div>
              </div>
            ) : (
              <Image
                src={item.src}
                alt={`Memory ${item.id}`}
                width={item.width}
                height={item.height}
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-full w-full object-cover opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.02]"
              />
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <p className="text-xs font-bold text-white truncate">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-2xl md:flex-row"
            >
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                className="absolute right-4 top-4 z-50 rounded-full bg-black/50 p-2 text-white hover:bg-white/20 backdrop-blur-md"
              >
                <X size={20} />
              </button>

              <div className="relative flex w-full items-center justify-center bg-black p-4 md:w-2/3">
                {selectedItem.type === 'video' ? (
                  <video
                    src={selectedItem.src}
                    controls
                    autoPlay
                    className="max-h-[78vh] max-w-full"
                  />
                ) : (
                  <Image
                    src={selectedItem.src}
                    alt={`Memory ${selectedItem.id}`}
                    width={selectedItem.width}
                    height={selectedItem.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="max-h-[78vh] h-auto w-auto max-w-full object-contain"
                  />
                )}
              </div>

              <div className="flex flex-col justify-center overflow-y-auto p-8 md:w-1/3 md:p-10">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-rose-400">
                  Memory #{selectedItem.id}
                </h3>
                <p className="whitespace-pre-line text-lg font-light leading-relaxed text-white/90">
                  {selectedItem.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
