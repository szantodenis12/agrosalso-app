'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import type { CarouselApi } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import {
  LZ_I18N,
  LZ_IMAGES,
  LZ_PHONE_DISPLAY,
  LZ_PHONE_HREF,
  LZ_PRICES,
  LZ_WHATSAPP_NUMBER,
  PRICES_PLUS_TVA,
} from './lameZapadaContent';

export function LameZapada() {
  const { lang } = useLanguage();
  const c = LZ_I18N[lang];
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  const scrollTo = useCallback((i: number) => api?.scrollTo(i), [api]);

  const n = LZ_IMAGES.length;
  const waHref = `https://wa.me/${LZ_WHATSAPP_NUMBER}?text=${encodeURIComponent(c.whatsappText)}`;

  const reveal = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <div className="bg-white pt-16 md:pt-24">
      <section
        id="lame-zapada"
        className="relative py-20 md:py-32 px-6 md:px-14 bg-neutral-950 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-6 md:-bottom-10 left-0 right-0 text-center font-headline font-extrabold uppercase tracking-tighter leading-none text-[24vw] text-white/[0.04] whitespace-nowrap"
        >
          {c.watermark}
        </div>

        <div className="relative max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-10 lg:gap-y-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={reveal}
              className="space-y-5 md:space-y-6 lg:self-end"
            >
              <h2 className="font-headline font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-[1.1] max-w-xl [text-wrap:balance]">
                {c.title}
              </h2>
              <p className="text-neutral-400 font-body text-base md:text-lg leading-relaxed max-w-lg [text-wrap:pretty]">
                {c.text}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center"
            >
              <Carousel opts={{ loop: true }} setApi={setApi} aria-label={c.carouselLabel}>
                <CarouselContent>
                  {LZ_IMAGES.map((src, i) => (
                    <CarouselItem
                      key={src}
                      aria-label={c.slideOf.replace('{n}', String(i + 1)).replace('{total}', String(n))}
                    >
                      <figure>
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-900">
                          <Image
                            src={src}
                            alt={c.images[i].alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 700px"
                            priority={i === 0}
                            loading={i === 0 ? 'eager' : 'lazy'}
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="pt-4 md:pt-5 text-neutral-400 font-body text-sm md:text-base">
                          {c.images[i].caption}
                        </figcaption>
                      </figure>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <div className="mt-5 md:mt-6 flex items-center justify-between lg:justify-start lg:gap-10">
                  <div className="flex gap-2">
                    {LZ_IMAGES.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        aria-label={c.slide.replace('{n}', String(i + 1))}
                        aria-current={i === current}
                        onClick={() => scrollTo(i)}
                        className={cn(
                          'h-2 rounded-full transition-all',
                          i === current ? 'w-8 bg-accent-lime' : 'w-2 bg-white/30 hover:bg-white/50',
                        )}
                      />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      aria-label={c.prev}
                      onClick={() => api?.scrollPrev()}
                      className="w-12 h-12 rounded-full border-2 border-white/30 text-white hover:border-white transition-colors flex items-center justify-center"
                    >
                      <ArrowLeft size={18} strokeWidth={2.5} />
                    </button>
                    <button
                      type="button"
                      aria-label={c.next}
                      onClick={() => api?.scrollNext()}
                      className="w-12 h-12 rounded-full bg-white text-neutral-950 hover:bg-accent-lime transition-colors flex items-center justify-center"
                    >
                      <ArrowRight size={18} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </Carousel>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={reveal}
              className="lg:self-start max-w-xl"
            >
              <dl className="border-b border-white/15">
                {LZ_PRICES.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-baseline justify-between gap-6 py-4 md:py-5 border-t border-white/15"
                  >
                    <dt className="font-headline font-bold text-xl md:text-2xl text-white">
                      {c.widthLabels[p.id]}
                    </dt>
                    <dd className="text-right">
                      <span className="font-headline font-extrabold text-4xl md:text-5xl text-accent-lime tracking-tight leading-none whitespace-nowrap">
                        {p.price}
                      </span>
                      {PRICES_PLUS_TVA && (
                        <span className="ml-3 text-neutral-400 font-body text-sm md:text-base whitespace-nowrap">
                          {c.vat}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 pt-8">
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-accent-lime hover:brightness-110 text-neutral-950 rounded-full p-1.5 flex items-center justify-between transition-all duration-300 group/btn w-full sm:w-fit gap-3 sm:gap-10 shadow-2xl shadow-accent-lime/20"
                  >
                    <span className="pl-5 sm:pl-6 text-[13px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-widest whitespace-nowrap">
                      {c.ctaWhatsapp}
                    </span>
                    <div className="w-10 h-10 bg-neutral-950 rounded-full flex items-center justify-center transition-transform group-hover/btn:rotate-45 shrink-0">
                      <ArrowUpRight size={20} className="text-white" strokeWidth={3} />
                    </div>
                  </motion.div>
                </a>
                <a href={LZ_PHONE_HREF} className="w-full sm:w-auto shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-transparent border-2 border-white text-white rounded-full p-1.5 flex items-center justify-between transition-all duration-300 group/btn w-full sm:w-fit gap-3 sm:gap-10"
                  >
                    <span className="pl-5 sm:pl-6 text-[13px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-widest whitespace-nowrap">
                      {c.ctaCall} {LZ_PHONE_DISPLAY}
                    </span>
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center transition-transform group-hover/btn:rotate-45 shrink-0">
                      <ArrowUpRight size={20} className="text-black" strokeWidth={3} />
                    </div>
                  </motion.div>
                </a>
              </div>

              <p className="pt-5 text-sm text-neutral-400 font-body [text-wrap:pretty]">{c.footnote}</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
