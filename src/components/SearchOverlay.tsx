import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { priceListProducts } from '../data/pricelist';
import { searchProducts } from '../utils/search';
import { formatNGN } from '../utils/currency';
export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchProducts(priceListProducts, query), [query]);
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);
  return createPortal(<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[60] bg-black/50" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search products">
      <div className="bg-white w-full max-h-[85vh] flex flex-col shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-3 border-b border-gray-100">
          <Search className="h-5 w-5 text-gray-400 shrink-0" />
          <input ref={inputRef} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products…" aria-label="Search products" className="flex-1 py-2 text-lg outline-none bg-transparent" />
          <button onClick={onClose} className="p-2 -mr-2 text-black hover:text-gray-600" aria-label="Close search">
            <X className="h-6 w-6" />
          </button>
        </div>
        {query.trim() && <div className="container mx-auto px-4 md:px-6 py-4 overflow-y-auto">
            {results.length === 0 ? <p className="text-gray-500 py-6 text-center">No products match “{query.trim()}”.</p> : <ul className="divide-y divide-gray-100">
                {results.map(p => <li key={p.id}>
                    <Link to={`/product/${p.id}`} onClick={onClose} className="flex items-center gap-4 py-3 hover:bg-gray-50 -mx-2 px-2">
                      <img src={p.image} alt="" loading="lazy" decoding="async" className={`w-14 h-14 shrink-0 bg-gray-100 ${p.imageFit === 'contain' ? 'object-contain p-1 bg-white' : 'object-cover'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{p.name}</p>
                        <p className="text-sm text-gray-500">{p.category}</p>
                      </div>
                      <span className="text-sm font-medium">{formatNGN(p.price)}</span>
                    </Link>
                  </li>)}
              </ul>}
          </div>}
      </div>
    </motion.div>, document.body);
}
