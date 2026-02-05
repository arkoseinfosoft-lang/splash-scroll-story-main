import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import bottlePouring from '@/assets/bottle-pouring.jpeg';
import bottleStanding from '@/assets/bottle-standing.png';

interface ProductSize {
  size: string;
  label: string;
  description: string;
}

const products: ProductSize[] = [
  { size: '330ml', label: 'On-the-Go', description: 'Perfect for your daily commute' },
  { size: '500ml', label: 'Active', description: 'Ideal for workouts and outdoor activities' },
  { size: '1.5L', label: 'Family', description: 'For home and gatherings' },
  { size: '5L', label: 'Everyday', description: 'Your home hydration solution' },
];

const ProductSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="products" ref={ref} className="py-24 md:py-32 gradient-glacier">
      <div className="container max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span 
            className="text-display text-xs text-primary mb-4 block"
            animate={isInView ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Our Products
          </motion.span>
          <h2 className="text-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Every Size, Every Moment
          </h2>
          <div className="divider-glow max-w-32 mx-auto" />
        </motion.div>

        {/* Product showcase */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={bottleStanding}
                alt="Aqua Sprinkle bottle"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-glacier-mist via-transparent to-transparent pointer-events-none" />
            {/* Glow effect behind bottle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/10 blur-3xl -z-10 animate-pulse-soft" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.size}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="group cursor-pointer glass-panel p-5 rounded-xl hover:shadow-float transition-all duration-500"
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {product.size}
                  </span>
                  <span className="text-display text-xs text-primary font-semibold">
                    {product.label}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm font-medium">{product.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Pouring image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative rounded-2xl overflow-hidden shadow-float"
        >
          <img
            src={bottlePouring}
            alt="Aqua Sprinkle pouring fresh water"
            className="w-full h-72 md:h-[420px] object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-glacier-mist/80 via-glacier-mist/40 to-transparent flex items-center">
            <motion.div 
              className="p-8 md:p-14 max-w-lg"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <h3 className="text-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Pure Refreshment
              </h3>
              <p className="text-muted-foreground text-base font-medium leading-relaxed">
                Every drop delivers the clean, crisp taste you deserve.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSection;
