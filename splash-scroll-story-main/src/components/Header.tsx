import { motion, useScroll, useTransform } from 'framer-motion';
import Logo from './Logo';

const Header = () => {
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0.3, 1]);
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ['hsl(198 50% 96% / 0)', 'hsl(198 50% 96% / 0.95)']
  );
  const headerBlur = useTransform(scrollY, [0, 100], [0, 12]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 py-4 md:py-5"
      style={{ 
        backgroundColor: headerBg,
        backdropFilter: useTransform(headerBlur, (v) => `blur(${v}px)`),
      }}
    >
      <div className="container max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="hover:opacity-80 transition-opacity duration-300"
          style={{ opacity: headerOpacity }}
        >
          <Logo size="sm" animate={false} />
        </motion.a>

        {/* Navigation */}
        <motion.nav
          className="hidden md:flex items-center gap-8"
          style={{ opacity: headerOpacity }}
        >
          {['Products', 'Sustainability', 'About'].map((link, index) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-display text-xs text-muted-foreground hover:text-primary transition-all duration-300 relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.nav>
      </div>
    </motion.header>
  );
};

export default Header;
