// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../src/App';
import { ADDRESS, DIRECTIONS, MAP, OFFICIAL } from '../src/destinations';

beforeEach(() => {
  window.location.hash = '#/home';
  vi.stubGlobal('scrollTo', vi.fn());
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('visitor journeys', () => {
  it('opens and closes the mobile menu, including Escape and same-page links', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole('navigation').querySelector('a')!);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
  it('navigates to the visit page and preserves its verified contact links', () => {
    render(<App />);
    window.location.hash = '#/visit';
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(screen.getByRole('heading', { name: /come find/i })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /202\) 861-8200/i })[0].getAttribute('href')).toBe('tel:+12028618200');
    expect(screen.getByRole('link', { name: /visit the official website/i }).getAttribute('href')).toBe(OFFICIAL);
  });
  it('changes the actual directions destination URL for each travel choice', () => {
    window.location.hash = '#/visit';
    render(<App />);
    const link = screen.getByRole('link', { name: /open directions/i });
    for (const [label, mode] of [['Drive','driving'], ['Transit','transit'], ['Walk','walking']] as const) {
      fireEvent.click(screen.getByRole('radio', { name: label }));
      const url = new URL(link.getAttribute('href')!);
      expect(url.origin + url.pathname).toBe('https://www.google.com/maps/dir/');
      expect(url.searchParams.get('api')).toBe('1');
      expect(url.searchParams.get('destination')).toBe(ADDRESS);
      expect(url.searchParams.get('travelmode')).toBe(mode);
      expect(link.getAttribute('href')).toBe(DIRECTIONS[mode]);
    }
    expect(screen.getByRole('link', { name: /view the hotel listing/i }).getAttribute('href')).toBe(MAP);
  });
  it('offers real destinations, not empty or placeholder links', () => {
    render(<App />);
    for (const link of screen.getAllByRole('link')) {
      expect(link.getAttribute('href')).toBeTruthy();
      expect(link.getAttribute('href')).not.toBe('#');
    }
    expect(screen.getByRole('link', { name: /get directions/i }).getAttribute('href')).toBe(DIRECTIONS.driving);
  });
});

describe('in-page navigation', () => {
  it('keeps the visit route when the skip link is used', () => {
    window.location.hash = '#/visit';
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })));
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));
    expect(window.location.hash).toBe('#/visit');
    expect(scrollIntoView).toHaveBeenCalled();
    expect(document.activeElement?.id).toBe('main-content');
  });
});
