import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const initiatives = [
  {
    number: '100%',
    title: 'Recyclable',
    description: 'All our bottles are made from 100% recyclable materials',
  },
  {
    number: '50%',
    title: 'Reduced Plastic',
    description: 'We have cut our plastic usage by half since 2020',
  },
  {
    number: '0',
    title: 'Carbon Neutral',
    description: 'Our production process aims for zero carbon footprint',
  },
];

const SustainabilitySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 md:py-32 gradient-ice relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-glacier-light/20 blur-3xl animate-water-flow" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative">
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
            Sustainability
          </motion.span>
          <h2 className="text-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Caring for Tomorrow
          </h2>
          <div className="divider-glow max-w-32 mx-auto mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg font-medium">
            We believe in delivering purity not just in our water, but in our commitment to the planet.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          {initiatives.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="text-center glass-panel p-8 rounded-2xl hover:shadow-glow transition-all duration-500"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <motion.div 
                className="text-6xl md:text-7xl font-bold text-primary mb-4"
                animate={isInView ? { scale: [0.9, 1.05, 1] } : {}}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.15 }}
              >
                {item.number}
              </motion.div>
              <h3 className="text-display text-base text-foreground mb-4 font-semibold">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Commitment statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="divider-thin max-w-48 mx-auto mb-8" />
          <p className="text-display text-sm text-muted-foreground max-w-2xl mx-auto italic font-medium">
            "Water is life. We are committed to ensuring its purity for generations to come."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
