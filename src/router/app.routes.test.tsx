import { describe, expect, test, vi } from 'vitest';
import { appRouter } from './app.routes';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, Outlet, RouterProvider, useParams } from 'react-router';

vi.mock('@/heroes/layouts/HeroesLayout', () => ({ HeroesLayout: () => <div data-testid="heroes-layout"><Outlet /></div> }));
vi.mock('@/heroes/pages/home/HomePage', () => ({ HomePage: () => <div data-testid="home-page"></div> }));

vi.mock('@/heroes/pages/hero/HeroPage', () => ({
  HeroPage: () => {
    const { idSlug = '' } = useParams();

    return (
      <div data-testid="hero-page">HeroPage - {idSlug}</div>
    )
  }
}));

vi.mock('@/heroes/pages/search/SearchPage', () => ({default: () => <div data-testid="search-page"></div>}));

describe('AppRoutes', () => {
  test('should be configured as expected', () => {
    expect(appRouter.routes).toMatchSnapshot();
  });

  test('should render home page at root path', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/'],
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByTestId('home-page')).toBeDefined();
  });

  test('should render hero page at /heroes/:idSlug path', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/heroes/clark-kent'],
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByTestId('hero-page')).toBeDefined();
    expect(screen.getByTestId('hero-page').innerHTML).toContain('clark-kent');
  });
  
  test('should render search page at /search path', async () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/search'],
    });
    
    render(<RouterProvider router={router} />);
    
    expect(await screen.findByTestId('search-page')).toBeDefined();
    // expect(await screen.findByText('Busqueda de SuperHéroes')).toBeDefined();
  });

  test('should redirect to home page for unknown routes', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/hero'],
    });
    
    render(<RouterProvider router={router} />);

    expect(screen.getByTestId('home-page')).toBeDefined();
  });
})