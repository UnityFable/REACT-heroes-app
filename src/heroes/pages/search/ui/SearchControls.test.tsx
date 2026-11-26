import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, test } from 'vitest';

import { SearchControls } from './SearchControls';

// if (typeof window.ResizeObserver === 'undefined') {
//   class ResizeObserver {
//     observe() { }
//     unobserve() { }
//     disconnect() { }
//   }

//   window.ResizeObserver = ResizeObserver;
// }

const renderSearchControls = (initialEntries: string[] = ['/']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <SearchControls />
    </MemoryRouter>
  );
}

describe('SearchControls', () => {
  test('should render searchControls with default values', () => {
    const { container } = renderSearchControls();

    expect(container).toMatchSnapshot();
  });

  test('should set input value when search param name is set', () => {
    const name = 'batman';
    renderSearchControls([`/?name=${name}`]);

    const input = screen.getByPlaceholderText('Busca héroes, villanos, poderes, equipos...');
    expect(input.getAttribute('value')).toBe(name);
  });

  test('should change params when input is changed and enter is pressed', () => {
    const name = 'Batman';
    renderSearchControls([`/?name=${name}`]);

    const input = screen.getByPlaceholderText('Busca héroes, villanos, poderes, equipos...');
    expect(input.getAttribute('value')).toBe(name);

    fireEvent.change(input, { target: { value: 'Superman' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(input.getAttribute('value')).toBe('Superman');
  });

  test('should change params strength when slider changes', async () => {
    renderSearchControls(['/?active-accordion=advanced-filters']);
    await waitFor(() => {
      expect(screen.getByRole('group')).toBeDefined();
    });

    const sliderGroup = screen.getByRole('group');
    const slider = sliderGroup.querySelector('input');

    expect(slider?.getAttribute('value')).toBe('0');
    
    fireEvent.keyDown(slider as Element, { key: 'ArrowRight' });
    
    expect(slider?.getAttribute('value')).toBe('1');
  });

  test('should accordion be open when active-accordion param is set', async () => {
    renderSearchControls(['/?active-accordion=advanced-filters']);
    await waitFor(() => {
      expect(screen.getByRole('group')).toBeDefined();
    });

    const accordion = screen.getByTestId('accordion');
    const accordionItem = accordion.querySelector('div');

    expect(accordionItem?.getAttributeNames()).toContain('data-open');
  });

  test('should accordion be closed when active-accordion param is not set', async () => {
    renderSearchControls();

    const accordion = screen.getByTestId('accordion');
    const accordionItem = accordion.querySelector('div');

    expect(accordionItem?.getAttributeNames()).toContain('data-closed');
  });
});