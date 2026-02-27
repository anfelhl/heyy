import { motion } from "framer-motion";
import { Heart, GraduationCap, Briefcase, Users, BookOpen, Star, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import FloatingHearts from "@/components/FloatingHearts";
import HusbandApplicationForm from "@/components/HusbandApplicationForm";
import villageLandscape from "@/assets/village-landscape.png";
import architectureHeritage from "@/assets/architecture-heritage.png";

const SectionDivider = () => <div className="section-divider" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <Sparkles size={40} className="mx-auto text-warm-gold" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-sans text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4"
          >
            A tribute to the most wonderful teacher
          </motion.p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-gradient leading-tight">
            Miss Yasmina
          </h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-display text-3xl md:text-4xl italic text-primary/70 mt-2"
          >
            Rechoum
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="h-0.5 bg-primary/40 mx-auto mt-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-muted-foreground font-body text-lg max-w-md mx-auto"
          >
            Architect of heritage, builder of minds, and the most beloved teacher
          </motion.p>
        </motion.div>
      </section>

      {/* Childhood */}
      <AnimatedSection className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Star size={28} className="mx-auto text-warm-gold mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">The Early Days</h2>
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
              Ouled Fayet — Where it all began
            </p>
          </div>
          <SectionDivider />
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="glass-card">
              <p className="text-foreground leading-relaxed text-lg">
                Born and raised in the charming town of <span className="font-semibold text-primary">Ouled Fayet</span>,
                young Yasmina was known for being the kindest and most studious girl in the neighbourhood.
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4">
                A regular at the legendary <span className="italic text-accent">"Zohir el Kebda"</span>,
                she could never resist a plate of delicious kebda — a true connoisseur from a young age! 🍽️
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4">
                But don't let her sweet nature fool you — she was also quite the{" "}
                <span className="font-semibold text-primary">"biya3a"</span>, a skill that
                kept her siblings, especially her brother, on their toes. They never stood a chance! 😄
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={villageLandscape}
                alt="Beautiful Algerian village landscape"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="bg-card p-3 text-center">
                <p className="text-sm text-muted-foreground italic">The beautiful hills of Ouled Fayet</p>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Studies */}
      <AnimatedSection className="py-24 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GraduationCap size={28} className="mx-auto text-terracotta mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">The Scholar</h2>
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
              Architecture & Heritage
            </p>
          </div>
          <SectionDivider />
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-lg order-2 md:order-1"
            >
              <img
                src={architectureHeritage}
                alt="Heritage architecture"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="bg-card p-3 text-center">
                <p className="text-sm text-muted-foreground italic">The world of architectural heritage</p>
              </div>
            </motion.div>
            <div className="glass-card order-1 md:order-2">
              <p className="text-foreground leading-relaxed text-lg">
                Yasmina pursued her passion in <span className="font-semibold text-primary">Architecture of Heritage</span> (Architecture de Patrimoine),
                diving deep into the cultural and traditional treasures of Algeria.
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4">
                She explored countless cultural and historical sites, immersing herself in the stories carved into ancient walls and winding streets.
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4">
                Her master's thesis was a labour of love — a detailed study of a beautiful village nestled in the mountains of{" "}
                <span className="font-semibold text-primary">Tizi Ouzou</span>, preserving its heritage for future generations. 🏛️
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Career */}
      <AnimatedSection className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Briefcase size={28} className="mx-auto text-sage mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">The Career</h2>
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
              From Architect to Beloved Teacher
            </p>
          </div>
          <SectionDivider />
          <div className="space-y-6 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card border-l-4 border-terracotta"
            >
              <h3 className="font-display text-xl text-foreground mb-2">🏗️ Architecture — Bab Ezzouar</h3>
              <p className="text-foreground leading-relaxed">
                She began her professional journey as an architect in Bab Ezzouar. Though her talent was undeniable,
                the compensation didn't match her brilliance. Sometimes, the world isn't ready for greatness.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card border-l-4 border-primary"
            >
              <h3 className="font-display text-xl text-foreground mb-2">📚 Teaching English — Her True Calling</h3>
              <p className="text-foreground leading-relaxed">
                Then came the transformation. Yasmina discovered her true calling: teaching English. With her{" "}
                <span className="font-semibold text-primary">beautiful British accent</span>, extraordinary creativity,
                and a methodology that makes learning feel like an adventure — she became the teacher every student dreams of.
              </p>
              <p className="text-foreground leading-relaxed mt-3">
                Innovative, passionate, and endlessly creative, she brings warmth and brilliance to every classroom.
                Her students don't just learn — they fall in love with the language. She is truly{" "}
                <span className="italic text-primary">aimée par tous ses étudiants</span>. 💕
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Personal Life */}
      <AnimatedSection className="py-24 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Users size={28} className="mx-auto text-primary mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">Her World</h2>
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
              Family & Heart
            </p>
          </div>
          <SectionDivider />
          <div className="glass-card max-w-2xl mx-auto text-center">
            <p className="text-foreground leading-relaxed text-lg">
              As the <span className="font-semibold text-primary">eldest</span> of four — with one sister and two brothers — Yasmina has always been the guiding star of her family.
            </p>
            <p className="text-foreground leading-relaxed text-lg mt-4">
              She shares an incredibly special bond with her <span className="font-semibold text-warm-gold">grandmother</span>,
              a relationship filled with love, wisdom, and cherished memories. 👵💛
            </p>
            <p className="text-foreground leading-relaxed text-lg mt-4">
              With the same strong mindset as her father, she carries forward the values of resilience,
              intelligence, and kindness that define her family.
            </p>
            <p className="text-foreground leading-relaxed text-lg mt-4">
              She adores her small, close-knit family with all her heart — and they adore her right back. 🏠✨
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Single / Application Form */}
      <AnimatedSection className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Heart size={28} className="mx-auto text-love-red fill-love-red mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">Status: Available 💍</h2>
            <p className="text-muted-foreground font-body text-lg max-w-md mx-auto mt-4">
              Yes, this brilliant, kind, beautiful woman is still single.
              Think you've got what it takes? Apply below.
            </p>
          </div>
          <SectionDivider />
          <h3 className="font-display text-2xl md:text-3xl text-center text-foreground mb-8">
            Future Husband Application Form 💌
          </h3>
          <HusbandApplicationForm />
        </div>
      </AnimatedSection>

      {/* Love Letter */}
      <AnimatedSection className="py-24 px-4 bg-secondary/30">
        <div className="max-w-3xl mx-auto relative">
          <div className="text-center mb-12">
            <BookOpen size={28} className="mx-auto text-primary mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">A Letter of Love</h2>
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
              From Haouili Mounira Anfal
            </p>
          </div>
          <SectionDivider />
          <div className="relative">
            <FloatingHearts />
            <motion.div
              initial={{ opacity: 0, rotateX: 20 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card relative z-10 bg-card/90 max-w-xl mx-auto"
              style={{ fontFamily: '"Lora", serif' }}
            >
              <p className="text-foreground leading-relaxed text-lg italic">
                Dearest Miss Yasmina,
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4 italic">
                Words cannot express how much you mean to me. You are more than a teacher — you are an inspiration,
                a guiding light, and someone I will carry in my heart forever.
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4 italic">
                I love you so deeply, and I wish you nothing but the very best this life has to offer.
                May this new chapter bring you even more happiness, joy, and the success you so greatly deserve.
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-4 italic">
                We are going to miss you more than you could ever know.
                But we know that wherever you go, you will shine — because that's simply who you are. ✨
              </p>
              <p className="text-foreground leading-relaxed text-lg mt-8 text-right">
                With all my love and gratitude,
              </p>
              <p className="text-primary font-display text-xl mt-2 text-right font-semibold">
                Haouili Mounira Anfal 💕
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="py-12 text-center bg-card">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground font-sans text-sm"
        >
          Made with 💕 for the most wonderful teacher in the world
        </motion.p>
        <p className="text-muted-foreground/50 font-sans text-xs mt-2">
          Miss Yasmina Rechoum — Forever in our hearts
        </p>
      </footer>
    </div>
  );
};

export default Index;
