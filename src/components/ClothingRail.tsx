import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { railItems } from '../data/rail';
import { formatNGN } from '../utils/currency';

function Hanger() {
  return <svg viewBox="0 0 60 30" className="relative z-0 mx-auto w-14 h-7 -mt-[3px] overflow-visible" aria-hidden="true">
      {/* hook wraps around the rail */}
      <path d="M30 13 V8.5 C30 6 33.5 5.5 33.5 2.6 C33.5 -0.2 30.2 -1.6 27.8 -0.2" fill="none" stroke="#6b7280" strokeWidth="1.6" strokeLinecap="round" />
      {/* shoulders */}
      <path d="M30 12 L5 25.5 C3 26.6 3.6 28.5 6 28.5 H54 C56.4 28.5 57 26.6 55 25.5 Z" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="30" cy="12.5" r="1.8" fill="#111" />
    </svg>;
}

export function ClothingRail() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  // Touch/pen taps select first; a second tap follows the link. Mouse clicks go straight through.
  const lastPointer = useRef<string>('mouse');
  const active = railItems.find(i => i.product.id === activeId) ?? null;

  const listVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.1 } },
  };
  const itemVariants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, x: 140 },
        visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } },
      };

  return <section className="relative bg-white md:min-h-[78svh] flex flex-col pt-[max(21vh,7rem)] pb-10">
      <h1 className="sr-only">Rex Collection</h1>

      <div onMouseLeave={() => setActiveId(null)}>
        <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory md:snap-none">
          <motion.ul className="relative w-max mx-auto flex items-start gap-3 px-[calc(50vw-3.5rem)] md:px-8 pb-8" variants={listVariants} initial="hidden" animate="visible" aria-label="Featured pieces">
            {/* the rail */}
            <li aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-0 h-[5px] rounded-full bg-gradient-to-b from-gray-100 via-gray-400 to-gray-600 shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
              <span className="absolute -left-1 -top-[3px] h-[11px] w-[11px] rounded-full bg-gradient-to-b from-gray-200 to-gray-500" />
              <span className="absolute -right-1 -top-[3px] h-[11px] w-[11px] rounded-full bg-gradient-to-b from-gray-200 to-gray-500" />
            </li>

            {railItems.map((item, i) => {
              const { product } = item;
              const isActive = activeId === product.id;
              const dimmed = activeId !== null && !isActive;
              return <motion.li key={product.id} variants={itemVariants} className={`relative shrink-0 snap-center w-28 md:w-24 lg:w-[7.5rem] 2xl:w-36 ${isActive ? 'z-10' : 'z-0'}`}>
                  {/* gentle sway, hinged at the hook */}
                  <motion.div style={{ transformOrigin: '50% 0%' }} animate={reduceMotion ? undefined : { rotate: [-1.4, 1.4] }} transition={{ duration: 2.4 + (i % 4) * 0.35, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.8 + i * 0.09 }}>
                    {/* lift forward / dim */}
                    <motion.div style={{ transformOrigin: '50% 0%' }} animate={{ scale: isActive ? 1.1 : 1, opacity: dimmed ? 0.35 : 1 }} transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}>
                      <Hanger />
                      <Link to={`/product/${product.id}`} className="relative z-10 -mt-3 block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4" onPointerDown={e => { lastPointer.current = e.pointerType; }} onMouseEnter={() => setActiveId(product.id)} onFocus={() => setActiveId(product.id)} onClick={e => {
                    if (lastPointer.current !== 'mouse' && !isActive) {
                      e.preventDefault();
                      setActiveId(product.id);
                    }
                  }}>
                        <img src={item.image} alt={product.name} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" draggable={false} className={`w-full aspect-[3/4] object-contain object-top select-none transition-[filter] duration-300 ${item.isCutout ? '' : 'mix-blend-multiply'} ${isActive ? 'drop-shadow-[0_14px_18px_rgba(0,0,0,0.18)]' : ''}`} />
                        <span className="sr-only">{formatNGN(product.price)}</span>
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.li>;
            })}
          </motion.ul>
        </div>

        {/* caption */}
        <div className="container mx-auto px-4 md:px-6 min-h-[112px]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {active ? <motion.div key={active.product.id} initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="text-center">
                <p className="text-[11px] uppercase tracking-[0.25em] text-gray-400">{active.product.category}</p>
                <p className="mt-1 text-lg md:text-xl text-black">
                  {active.product.name} <span className="text-gray-300">—</span> {formatNGN(active.product.price)}
                </p>
                <Link to={`/product/${active.product.id}`} className="mt-3 inline-flex items-center gap-2 border-b border-black pb-0.5 text-xs uppercase tracking-[0.2em] hover:text-gray-600 hover:border-gray-600 transition-colors">
                  Shop now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div> : <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-xs uppercase tracking-[0.25em] text-gray-400">
                <span className="md:hidden">Tap a piece to explore</span>
                <span className="hidden md:inline">Hover a piece to explore</span>
              </motion.p>}
          </AnimatePresence>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-4 md:mt-auto flex justify-end">
        <Link to="/shop" className="border-b border-black pb-0.5 text-xs uppercase tracking-[0.2em] hover:text-gray-600 transition-colors">
          View all
        </Link>
      </div>
    </section>;
}
