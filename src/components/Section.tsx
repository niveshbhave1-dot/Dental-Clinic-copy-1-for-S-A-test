"use client";

import React, { useEffect, useState } from 'react';
import { contentService, SectionConfig, SiteTheme } from '@/services/contentService';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

const Section = ({ id, children, className, containerClassName }: SectionProps) => {
  const [config, setConfig] = useState<SectionConfig | null>(null);
  const [theme, setTheme] = useState<SiteTheme | null>(null);

  useEffect(() => {
    const sections = contentService.getSectionsConfig();
    const sectionConfig = sections.find(s => s.id === id);
    setConfig(sectionConfig || null);
    setTheme(contentService.getTheme());
  }, [id]);

  if (config && !config.isVisible) return null;

  const getSpacingClass = (val: number) => {
    const map: Record<number, string> = {
      0: 'py-0',
      1: 'py-4 md:py-6',
      2: 'py-8 md:py-12',
      3: 'py-12 md:py-16',
      4: 'py-16 md:py-24',
      5: 'py-20 md:py-32',
      6: 'py-24 md:py-40',
      7: 'py-28 md:py-48',
      8: 'py-32 md:py-56',
      9: 'py-36 md:py-64',
      10: 'py-40 md:py-72'
    };
    return map[val] || 'py-20 md:py-32';
  };

  const getHorizontalPadding = (val: number) => {
    const map: Record<number, string> = {
      1: 'px-4 md:px-8',
      2: 'px-6 md:px-12',
      3: 'px-6 md:px-20',
      4: 'px-8 md:px-24',
      5: 'px-10 md:px-32'
    };
    return map[val] || 'px-6 md:px-20';
  };

  const spacingClass = config ? getSpacingClass(config.spacingTop) : 'py-20 md:py-32';
  const paddingClass = theme ? getHorizontalPadding(theme.horizontalPadding) : 'px-6 md:px-20';

  return (
    <section 
      id={id} 
      className={cn(spacingClass, className)}
    >
      <div className={cn("max-w-[1440px] mx-auto", paddingClass, containerClassName)}>
        {children}
      </div>
    </section>
  );
};

export default Section;