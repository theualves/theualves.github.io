import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ABOUT_FACTS, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 42%'],
  });

  const headingOpacity = useTransform(scrollYProgress, [0, 0.42], [0.28, 1]);
  const firstParagraphOpacity = useTransform(scrollYProgress, [0.18, 0.65], [0.22, 1]);
  const secondParagraphOpacity = useTransform(scrollYProgress, [0.38, 0.85], [0.22, 1]);
  const factsOpacity = useTransform(scrollYProgress, [0.55, 1], [0.28, 1]);

  return (
    <section ref={sectionRef} id="sobre" className="scroll-mt-24 w-full bg-[#F3EEFF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="overflow-hidden rounded-full lg:rounded-[24px] aspect-square lg:aspect-[4/5] w-40 sm:w-48 lg:w-full lg:max-w-[320px] ring-4 ring-white/80 lg:ring-0 shadow-md lg:shadow-none">
              <ResilientImage
                primarySrc={PROFILE.portrait.src}
                fallbackSrc={PROFILE.portrait.fallback}
                alt={PROFILE.portrait.alt}
                fallbackLabel={PROFILE.displayWithNickname}
                className="w-full h-full object-cover object-top"
                fallbackClassName="bg-soft-lilac text-[#1E1B4B] h-full w-full"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <Reveal>
                <p className="text-sm font-semibold text-[#6D28D9]">Sobre mim</p>
              </Reveal>
              <motion.h2
                style={{ opacity: headingOpacity }}
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1E1B4B] leading-[1.14] text-balance"
              >
                Transformo ideias em interfaces e sistemas reais.
              </motion.h2>
            </div>

            <div className="space-y-4 max-w-xl mx-auto lg:mx-0 text-base text-[#433E68] leading-relaxed">
              <motion.p style={{ opacity: firstParagraphOpacity }}>
                Sou Matheus Alves, desenvolvedor Full-Stack focado em criar aplicações web rápidas,
                acessíveis e bem resolvidas — unindo cuidado visual e engenharia limpa.
              </motion.p>
              <motion.p style={{ opacity: secondParagraphOpacity }}>
                Atuo de ponta a ponta, da modelagem de dados e APIs até o acabamento da interface,
                sempre priorizando clareza e fluidez para quem usa.
              </motion.p>
            </div>

            <motion.div
              style={{ opacity: factsOpacity }}
              className="flex flex-wrap items-start justify-center lg:justify-start gap-x-12 gap-y-6 pt-2"
            >
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <p className="font-display text-xl font-bold tracking-tight text-[#1E1B4B]">
                    {fact.value}
                  </p>
                  <p className="text-sm text-[#6B7280]">{fact.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
