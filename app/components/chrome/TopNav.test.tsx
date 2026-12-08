import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { currentHref, TopNav } from './TopNav';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

const links = [
  { label: 'Entries', href: '/posts' },
  { label: 'Talks', href: '/speaking' },
  { label: 'About', href: '/bio' },
];

describe('currentHref', () => {
  it('maps paths to the section they belong to', () => {
    expect(currentHref('/posts')).toBe('/posts');
    expect(currentHref('/posts/waist')).toBe('/posts');
    expect(currentHref('/notes')).toBe('/notes');
    expect(currentHref('/speaking')).toBe('/speaking');
    expect(currentHref('/bio')).toBe('/bio');
    expect(currentHref('/')).toBeNull();
    expect(currentHref('/postsx')).toBeNull();
  });
});

describe('TopNav', () => {
  it('marks only the current section', () => {
    pathname = '/posts/waist';
    render(<TopNav links={links} />);
    expect(screen.getByRole('link', { name: 'Entries' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  });
});
