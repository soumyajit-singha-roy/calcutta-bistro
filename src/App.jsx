import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';

const CalcuttaBistro = () => {
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>
      
      <div className="bg-zinc-950 text-zinc-100 overflow-x-hidden">
        <CustomCursor variant={cursorVariant} />
        <GrainOverlay />
        
        <HeroSection mousePosition={mousePosition} setCursorVariant={setCursorVariant} />
        <PhilosophySection />
        <HeritageTimeline />
        <StorySection />
        <ChefSection />
        <CuisineShowcase setCursorVariant={setCursorVariant} />
        <SignatureDishes />
        <ExperienceSection />
        <AtmosphereGallery />
        <TestimonialsSection />
        <LocationSection />
        <ReservationCTA setCursorVariant={setCursorVariant} />
        <FooterSection />
      </div>
    </>
  );
};

// Loading Screen
const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-zinc-950 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl mb-6 text-amber-50">
            Calcutta Bistro
          </h1>
          <motion.div
            className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-amber-700 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

// Custom Cursor
const CustomCursor = ({ variant }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const variants = {
    default: { width: 32, height: 32 },
    hover: { width: 80, height: 80 }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 border border-amber-600/50 rounded-full pointer-events-none z-[999] mix-blend-difference hidden md:block"
      animate={variants[variant]}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      style={{
        left: mousePos.x - 16,
        top: mousePos.y - 16,
      }}
    />
  );
};

// Grain Overlay
const GrainOverlay = () => (
  <div 
    className="fixed inset-0 opacity-[0.02] pointer-events-none z-50 mix-blend-overlay"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }}
  />
);

// Hero Section
const HeroSection = ({ mousePosition, setCursorVariant }) => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ opacity, scale }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          style={{ x: mousePosition.x * 0.3, y: mousePosition.y * 0.3 }}
          className="w-full h-full"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=90')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950" />
        </motion.div>
      </motion.div>

      <motion.div style={{ y }} className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="mb-8">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-700" />
              <span className="text-amber-600 text-sm tracking-[0.3em] font-light">EST. 2024</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-700" />
            </div>
          </motion.div>
          
          <h1 className="font-serif text-7xl md:text-[10rem] mb-8 tracking-tight text-amber-50 leading-none">
            Calcutta<br/>Bistro
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xl md:text-2xl tracking-[0.2em] text-amber-100/90 font-light mb-12">
            A Contemporary Expression of Kolkata
          </p>
          
          <motion.button
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
            className="group relative px-12 py-4 border border-amber-700/50 text-amber-100 tracking-widest text-sm overflow-hidden"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <span className="relative z-10">EXPLORE OUR STORY</span>
            <motion.div
              className="absolute inset-0 bg-amber-900/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.5 }}
            />
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-amber-700/60 tracking-widest">SCROLL</span>
          <div className="w-px h-20 bg-gradient-to-b from-amber-700/0 via-amber-700 to-amber-700/0" />
        </div>
      </motion.div>
    </section>
  );
};

// Philosophy Section
const PhilosophySection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-40 px-6 bg-gradient-to-b from-zinc-950 to-zinc-900">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">OUR PHILOSOPHY</span>
          <h2 className="font-serif text-5xl md:text-7xl mb-12 text-amber-50 leading-tight">
            Where Heritage<br/>Meets Modernity
          </h2>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-700 to-transparent mx-auto mb-16" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
          {[
            { title: "Authenticity", desc: "Every recipe carries the weight of generations, refined through years of mastery" },
            { title: "Innovation", desc: "We honor tradition while embracing the spirit of contemporary culinary artistry" },
            { title: "Excellence", desc: "From sourcing to service, we pursue perfection in every detail" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-8xl font-serif text-amber-900/10 group-hover:text-amber-900/20 transition-colors duration-700">
                {i + 1}
              </div>
              <h3 className="font-serif text-3xl mb-4 text-amber-100">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Heritage Timeline
const HeritageTimeline = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const milestones = [
    { year: "1850s", title: "Colonial Roots", desc: "The foundations of Bengali cuisine merge with European influences" },
    { year: "1920s", title: "Coffee House Era", desc: "Intellectuals gather, discussions bloom, a culture is born" },
    { year: "1970s", title: "Culinary Renaissance", desc: "Master chefs elevate traditional recipes to art forms" },
    { year: "2024", title: "Calcutta Bistro", desc: "A new chapter begins, honoring the past, defining the future" }
  ];

  return (
    <section ref={sectionRef} className="py-40 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <TextReveal>
          <div className="text-center mb-32">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">OUR HERITAGE</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50">A Journey Through Time</h2>
          </div>
        </TextReveal>

        <div className="relative">
          <motion.div 
            className="absolute left-1/2 top-0 w-px bg-amber-900/30"
            style={{ height: lineHeight }}
          />

          {milestones.map((milestone, i) => (
            <TimelineItem key={i} milestone={milestone} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ milestone, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-12 mb-24 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
        <h3 className="font-serif text-4xl md:text-5xl text-amber-200 mb-4">{milestone.year}</h3>
        <h4 className="text-2xl text-amber-50 mb-3">{milestone.title}</h4>
        <p className="text-zinc-400 leading-relaxed max-w-md ml-auto">{milestone.desc}</p>
      </div>
      
      <div className="relative z-10">
        <motion.div
          animate={isInView ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="w-4 h-4 rounded-full bg-amber-600 shadow-lg shadow-amber-600/50"
        />
      </div>
      
      <div className="flex-1" />
    </motion.div>
  );
};

// Story Section
const StorySection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-40 relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1609167830220-7164aa360951?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} />
      </div>

      <motion.div style={{ opacity, y }} className="max-w-4xl relative z-10">
        <TextReveal delay={0}>
          <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">THE STORY</span>
          <h2 className="font-serif text-5xl md:text-7xl mb-16 text-amber-50 leading-tight">
            Born from the Soul<br/>of Kolkata
          </h2>
        </TextReveal>

        <div className="space-y-12 text-lg md:text-xl leading-relaxed text-zinc-300 font-light">
          <TextReveal delay={0.2}>
            <p className="first-letter:text-7xl first-letter:font-serif first-letter:text-amber-600 first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              In the narrow lanes of Kolkata, where tram bells echo against colonial architecture 
              and the Hooghly flows with centuries of stories, there exists a quiet reverence for 
              tradition and a hunger for expression. This is the city of Tagore and Satyajit Ray, 
              of revolutionary thought and timeless art.
            </p>
          </TextReveal>

          <TextReveal delay={0.4}>
            <p>
              Calcutta Bistro is born from this duality — a space where the intellectual spirit of 
              Indian Coffee House meets the refined sensibilities of contemporary dining. We honor 
              the poets, the revolutionaries, the artists who made this city a beacon of thought and culture.
            </p>
          </TextReveal>

          <TextReveal delay={0.6}>
            <p>
              Every dish we serve carries the weight of memory and the lightness of innovation. 
              Our kitchen is a stage where ancestral recipes dance with modern techniques, where 
              mustard oil meets molecular gastronomy, where grandmother's wisdom transforms into 
              contemporary art.
            </p>
          </TextReveal>

          <TextReveal delay={0.8}>
            <p className="text-2xl font-serif italic text-amber-200">
              This is not nostalgia. This is Kolkata, reimagined for a new generation.
            </p>
          </TextReveal>
        </div>
      </motion.div>
    </section>
  );
};

// Chef Section
const ChefSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-40 px-6 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                alt="Chef"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
            </div>
            <div className="absolute bottom-8 left-8">
              <h3 className="font-serif text-4xl text-amber-50 mb-2">Rohan Chatterjee</h3>
              <p className="text-amber-600 tracking-widest text-sm">EXECUTIVE CHEF</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">CULINARY VISION</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 text-amber-50">
              Mastery Meets<br/>Imagination
            </h2>
            
            <div className="space-y-6 text-zinc-300 leading-relaxed">
              <p>
                Trained under Michelin-starred chefs in Europe and mentored by legendary Bengali home cooks, 
                Chef Rohan brings a unique perspective to Bengali cuisine.
              </p>
              <p>
                His philosophy is simple yet profound: respect the recipe, but never fear innovation. 
                Each dish is a conversation between his grandmother's kitchen and the finest dining rooms of Paris.
              </p>
              <p className="text-lg italic text-amber-200 font-serif pt-6 border-t border-amber-900/30">
                "Cooking is memory. Every spice tells a story, every technique honors those who came before us."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Cuisine Showcase
const CuisineShowcase = ({ setCursorVariant }) => {
  return (
    <section className="py-40 px-6 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <div className="text-center mb-32">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">THE CUISINE</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50 mb-8">Artistry on Every Plate</h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Each dish is a carefully orchestrated symphony of flavors, textures, and emotions
            </p>
          </div>
        </TextReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {[
            {
              name: "Chingri Malai Curry",
              category: "Seafood",
              description: "Tiger prawns bathed in coconut cream, kissed by green chilies and subtle hints of mustard oil. A coastal dream.",
              image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"
            },
            {
              name: "Kosha Mangsho",
              category: "Signature",
              description: "Slow-cooked mutton, caramelized to perfection. Six hours of patience, generations of technique, infinite flavor.",
              image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80"
            },
            {
              name: "Bhapa Ilish",
              category: "Heritage",
              description: "Hilsa, the queen of fish, steamed in banana leaf with mustard paste. Pure poetry from the Padma.",
              image: "https://static.wixstatic.com/media/584de3_b14c4bff227341f289bebad221b06d8b~mv2.jpg/v1/fill/w_480,h_432,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/584de3_b14c4bff227341f289bebad221b06d8b~mv2.jpg"
            },
            {
              name: "Lau Ghonto",
              category: "Vegetarian",
              description: "Bottle gourd transformed into art. Subtle, sophisticated, surprising. Proof that simplicity can be sublime.",
              image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80"
            }
          ].map((dish, index) => (
            <DishShowcaseCard 
              key={index} 
              dish={dish} 
              index={index}
              setCursorVariant={setCursorVariant}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const DishShowcaseCard = ({ dish, index, setCursorVariant }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        setIsHovered(true);
        setCursorVariant("hover");
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setCursorVariant("default");
      }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden bg-zinc-950 rounded-sm shadow-2xl">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-[4/3] overflow-hidden"
        >
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        </motion.div>

        <motion.div
          animate={{ y: isHovered ? -12 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 right-0 p-8"
        >
          <span className="text-amber-600 text-xs tracking-[0.3em] mb-3 block">{dish.category.toUpperCase()}</span>
          <h3 className="font-serif text-3xl md:text-4xl mb-4 text-amber-50">{dish.name}</h3>
          <p className="text-zinc-400 leading-relaxed font-light">
            {dish.description}
          </p>
        </motion.div>

        <motion.div
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 shadow-[inset_0_0_80px_rgba(217,119,6,0.2)] pointer-events-none"
        />
      </div>
    </motion.div>
  );
};

// Signature Dishes
const SignatureDishes = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={sectionRef} className="py-40 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <TextReveal>
          <div className="text-center mb-24">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">SIGNATURE COLLECTION</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50">Iconic Creations</h2>
          </div>
        </TextReveal>

        <div className="space-y-32">
          <SignatureDishRow
            title="Mishti Doi Brûlée"
            description="The beloved Bengali sweet yogurt, reimagined with a caramelized sugar crown. A bridge between tradition and innovation."
            details="Served in handcrafted terracotta, topped with edible gold leaf"
            image="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=80"
            reverse={false}
            scrollYProgress={scrollYProgress}
          />
          
          <SignatureDishRow
            title="Daab Chingri"
            description="Tiger prawns cooked inside a tender coconut with aromatic spices. The coconut becomes both vessel and flavor."
            details="Sourced from the Sundarbans, prepared tableside"
            image="https://curlytales.com/wp-content/uploads/2021/02/Daab-chingri-Copy.jpg"
            reverse={true}
            scrollYProgress={scrollYProgress}
          />

          <SignatureDishRow
            title="Sorshe Bata Maach"
            description="River fish in pungent mustard paste. Raw, honest, unapologetic. The taste of Bengal's waters."
            details="Freshly ground mustard, raw green chilies, pure tradition"
            image="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1200&q=80"
            reverse={false}
            scrollYProgress={scrollYProgress}
          />
        </div>
      </div>
    </section>
  );
};

const SignatureDishRow = ({ title, description, details, image, reverse, scrollYProgress }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const { scrollYProgress: localProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const imageScale = useTransform(localProgress, [0, 0.5, 1], [1.2, 1, 1.2]);
  const imageY = useTransform(localProgress, [0, 1], [50, -50]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1.2 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className={`${reverse ? 'lg:order-2' : ''}`}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 60 : -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h3 className="font-serif text-4xl md:text-6xl mb-6 text-amber-50">{title}</h3>
          <p className="text-xl text-zinc-300 leading-relaxed mb-6">{description}</p>
          <p className="text-amber-600 italic">{details}</p>
        </motion.div>
      </div>

      <motion.div 
        className={`relative overflow-hidden rounded-sm ${reverse ? 'lg:order-1' : ''}`}
        initial={{ opacity: 0, x: reverse ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <motion.div 
          style={{ scale: imageScale, y: imageY }}
          className="aspect-[16/10]"
        >
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-zinc-950/20" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// Experience Section
const ExperienceSection = () => {
  const experiences = [
    {
      title: "Chef's Table",
      subtitle: "An Intimate Journey",
      description: "Six courses, three hours, countless stories. Watch our chefs work their magic from the best seat in the house.",
      icon: "🔪",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
    },
    {
      title: "Wine Pairing",
      subtitle: "Global Meets Local",
      description: "Carefully curated wines and spirits that complement the complexity of Bengali cuisine.",
      icon: "🍷",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80"
    },
    {
      title: "Private Events",
      subtitle: "Your Celebration, Our Canvas",
      description: "From intimate gatherings to grand celebrations, we craft experiences as unique as your story.",
      icon: "✨",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80"
    }
  ];

  return (
    <section className="py-40 px-6 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <div className="text-center mb-32">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">EXPERIENCES</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50">
              Beyond Dining
            </h2>
          </div>
        </TextReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({ experience, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-sm"
    >
      <div className="aspect-[3/4] relative">
        <motion.img
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.8 }}
          src={experience.image}
          alt={experience.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/30" />
        
        <motion.div
          animate={{ y: isHovered ? -20 : 0 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 p-8"
        >
          <div className="text-5xl mb-4">{experience.icon}</div>
          <h3 className="font-serif text-3xl mb-2 text-amber-50">{experience.title}</h3>
          <p className="text-amber-600 text-sm tracking-widest mb-4">{experience.subtitle}</p>
          <p className="text-zinc-300 leading-relaxed">{experience.description}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Atmosphere Gallery
const AtmosphereGallery = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80", caption: "The Main Hall" },
    { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80", caption: "Intimate Corners" },
    { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80", caption: "Evening Ambiance" }
  ];

  return (
    <section className="py-40 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <div className="text-center mb-32">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">THE SPACE</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50 mb-8">
              Where Stories Unfold
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Every corner whispers tales of Kolkata. From vintage memorabilia to contemporary art, 
              the space itself is a narrative.
            </p>
          </div>
        </TextReveal>

        <div className="space-y-24">
          {images.map((img, index) => (
            <AtmosphereImage key={index} src={img.url} caption={img.caption} index={index} />
          ))}
        </div>

        <TextReveal delay={0.8}>
          <div className="mt-32 text-center max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl leading-relaxed text-zinc-400 font-light italic font-serif">
              "A space where conversations linger like incense smoke, where time moves 
              to the rhythm of adda, where Kolkata's spirit finds a home in every corner, 
              every shadow, every shaft of light."
            </p>
          </div>
        </TextReveal>
      </div>
    </section>
  );
};

const AtmosphereImage = ({ src, caption, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.3, 1, 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className="relative h-[70vh] overflow-hidden rounded-sm group"
    >
      <motion.div style={{ scale }} className="w-full h-full">
        <img src={src} alt={caption} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-zinc-950/30 group-hover:bg-zinc-950/10 transition-colors duration-700" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute bottom-12 left-12"
      >
        <span className="font-serif text-4xl text-amber-50 tracking-wide">{caption}</span>
      </motion.div>
    </motion.div>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Calcutta Bistro is not just a meal, it's a pilgrimage to the soul of Bengali cuisine. Every bite carries centuries.",
      author: "Priya Mukherji",
      title: "Food Critic, The Telegraph",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
    },
    {
      quote: "Where tradition whispers and innovation sings. This is what Bengali food was always meant to become.",
      author: "Arjun Sengupta",
      title: "Chef & Author",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
    },
    {
      quote: "An experience that transcends dining. It's art, memory, and future all plated together with profound respect.",
      author: "Maya Krishnan",
      title: "Travel & Lifestyle",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
    }
  ];

  return (
    <section className="py-40 px-6 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <div className="text-center mb-32">
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">VOICES</span>
            <h2 className="font-serif text-5xl md:text-7xl text-amber-50">
              What They Say
            </h2>
          </div>
        </TextReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.2 }}
      className="bg-zinc-950 p-8 rounded-sm border border-amber-900/20"
    >
      <p className="text-xl text-zinc-300 leading-relaxed mb-8 italic">
        "{testimonial.quote}"
      </p>
      
      <div className="flex items-center gap-4">
        <img 
          src={testimonial.image} 
          alt={testimonial.author}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h4 className="text-amber-50 font-medium">{testimonial.author}</h4>
          <p className="text-sm text-zinc-500">{testimonial.title}</p>
        </div>
      </div>
    </motion.div>
  );
};

// Location Section
const LocationSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-40 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2 }}
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] mb-6 block">VISIT US</span>
            <h2 className="font-serif text-5xl md:text-7xl mb-12 text-amber-50">
              Find Us in<br/>the Heart of<br/>Kolkata
            </h2>
            
            <div className="space-y-8 text-zinc-300">
              <div>
                <h3 className="text-xl text-amber-100 mb-3">Address</h3>
                <p className="leading-relaxed">
                  23B, Park Street<br/>
                  Kolkata, West Bengal 700016<br/>
                  India
                </p>
              </div>

              <div>
                <h3 className="text-xl text-amber-100 mb-3">Hours</h3>
                <p className="leading-relaxed">
                  Lunch: 12:00 PM – 3:00 PM<br/>
                  Dinner: 7:00 PM – 11:00 PM<br/>
                  Closed Mondays
                </p>
              </div>

              <div>
                <h3 className="text-xl text-amber-100 mb-3">Contact</h3>
                <p className="leading-relaxed">
                  +91 33 1234 5678<br/>
                  reservations@calcuttabistro.in
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2 }}
            className="relative aspect-square rounded-sm overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
              alt="Location"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-amber-600 text-sm tracking-widest mb-2">PARK STREET</p>
              <p className="text-amber-50 text-2xl font-serif">Where History Meets Flavor</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Reservation CTA
const ReservationCTA = ({ setCursorVariant }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.5 });

  return (
    <section ref={sectionRef} className="py-40 px-6 bg-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80"
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2 }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <h2 className="font-serif text-6xl md:text-8xl mb-8 text-amber-50">
          Reserve Your Table
        </h2>
        
        <p className="text-2xl text-zinc-300 mb-16 leading-relaxed">
          Experience Kolkata's finest. Limited seating ensures an intimate journey.
        </p>

        <motion.button
          onMouseEnter={() => setCursorVariant("hover")}
          onMouseLeave={() => setCursorVariant("default")}
          whileHover={{ scale: 1.05 }}
          className="group relative px-16 py-6 bg-amber-700 text-zinc-950 font-medium tracking-widest text-sm overflow-hidden"
        >
          <span className="relative z-10">BOOK NOW</span>
          <motion.div
            className="absolute inset-0 bg-amber-600"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.5 }}
          />
        </motion.button>

        <p className="mt-8 text-zinc-500 text-sm">
          Or call us at +91 33 1234 5678
        </p>
      </motion.div>
    </section>
  );
};

// Footer Section
const FooterSection = () => {
  return (
    <footer className="py-24 px-6 border-t border-amber-900/20 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-serif text-4xl text-amber-50 mb-6">Calcutta Bistro</h3>
            <p className="text-zinc-400 leading-relaxed mb-6">
              A contemporary expression of Kolkata's soul. Where heritage meets innovation, 
              and every meal tells a story.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'Twitter'].map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, color: '#d97706' }}
                  className="text-zinc-500 hover:text-amber-600 transition-colors"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-amber-100 mb-6 tracking-wider text-sm">QUICK LINKS</h4>
            <ul className="space-y-3 text-zinc-400">
              <li><a href="#" className="hover:text-amber-600 transition-colors">Menu</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Reservations</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Private Events</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-amber-100 mb-6 tracking-wider text-sm">CONTACT</h4>
            <ul className="space-y-3 text-zinc-400">
              <li>23B Park Street</li>
              <li>Kolkata 700016</li>
              <li>+91 33 1234 5678</li>
              <li>hello@calcuttabistro.in</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-amber-900/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
            <p>© 2024 Calcutta Bistro. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-amber-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Text Reveal Component
const TextReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default CalcuttaBistro;