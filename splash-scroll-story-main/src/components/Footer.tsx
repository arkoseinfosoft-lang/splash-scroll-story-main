import { motion } from 'framer-motion';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="py-16 md:py-20 gradient-ice border-t border-border/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/5 to-transparent" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative">
        {/* Logo and tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-12"
        >
          <Logo size="lg" />
          <p className="text-muted-foreground text-sm mt-4 font-medium">Pure Water. Fresh Life.</p>
        </motion.div>

        {/* Minimal links */}
        <motion.nav
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          {['Products', 'Sustainability', 'About', 'Contact'].map((link, index) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-display text-xs text-muted-foreground hover:text-primary transition-all duration-300 font-semibold relative group"
              whileHover={{ y: -2 }}
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.nav>

        {/* Divider */}
        <div className="divider-thin max-w-xs mx-auto mb-8" />

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground font-medium"
        >
          © {new Date().getFullYear()} Aqua Sprinkle. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
