"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, HeroContent } from '@/services/contentService';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import Section from './Section';

const Hero = () => {
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const data = contentService.getHero();
    setHero(data);
    // Small delay to ensure DOM is ready for transitions
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!hero) return null;

  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          <span className="block">{parts[0]}.</span>
          <span className="block text-slate-400 italic font-serif">{parts[1].trim()}</span>
        </>
      );
    }
    return title;
  };

  return (
    <Section id="hero" className="relative min-h-[85vh] flex items-center pt-32 md:pt-40 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 hidden lg:block" />
      
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center w-full">
        <div 
          className={`space-y-8 lg:space-y-10 transition-all duration-1000 relative z-20 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {hero.tag || "Now Accepting New Patients"}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight max-w-2xl">
              {renderTitle(hero.title)}
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed">
              {hero.subtitle}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all">
              <a href={hero.ctaLink}>{hero.ctaText}</a>
            </Button>
            
            <Button asChild variant="ghost" size="lg" className="rounded-2xl h-16 px-8 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-50 group">
              <Link to={hero.secondaryCtaLink || "/portfolio?tab=clinic"}>
                {hero.secondaryCtaText}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold text-slate-900">{hero.statsTitle}</p>
              <p className="text-slate-500">{hero.statsSubtext}</p>
            </div>
          </div>
        </div>

        <div className={`relative mt-12 lg:mt-0 transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl z-10">
            <img src={hero.image} alt="Hero" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            
            {hero.hasVideo && (
              <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
                <DialogTrigger asChild>
                  <button className="absolute inset-0 m-auto w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform group z-20">
                    <Play className="fill-white ml-1" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${getYouTubeId(hero.videoUrl)}?autoplay=1`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;