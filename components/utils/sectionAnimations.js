'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function revealSectionHeader(headerEl, triggerEl) {
  if (!headerEl || prefersReducedMotion()) return;

  gsap.from(headerEl.children, {
    opacity: 0,
    y: 36,
    duration: 0.85,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: triggerEl || headerEl,
      start: 'top 82%',
      toggleActions: 'play none none reverse',
    },
  });
}

export function revealStagger(items, triggerEl, options = {}) {
  if (!items?.length || prefersReducedMotion()) return;

  gsap.from(items, {
    opacity: 0,
    y: options.y ?? 40,
    x: options.x ?? 0,
    scale: options.scale ?? 0.96,
    duration: options.duration ?? 0.75,
    stagger: options.stagger ?? 0.12,
    ease: options.ease ?? 'power3.out',
    scrollTrigger: {
      trigger: triggerEl,
      start: options.start ?? 'top 80%',
      toggleActions: 'play none none reverse',
    },
  });
}

export function revealSlide(el, triggerEl, direction = 'left', delay = 0) {
  if (!el || prefersReducedMotion()) return;

  const x = direction === 'left' ? -50 : direction === 'right' ? 50 : 0;
  const y = direction === 'up' ? 50 : direction === 'down' ? -50 : 0;

  gsap.from(el, {
    opacity: 0,
    x,
    y,
    duration: 0.9,
    delay,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: triggerEl || el,
      start: 'top 82%',
      toggleActions: 'play none none reverse',
    },
  });
}

export function revealScale(el, triggerEl) {
  if (!el || prefersReducedMotion()) return;

  gsap.from(el, {
    opacity: 0,
    scale: 0.88,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: triggerEl || el,
      start: 'top 82%',
      toggleActions: 'play none none reverse',
    },
  });
}
