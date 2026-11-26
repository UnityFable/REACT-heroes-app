import { fireEvent, render, screen } from '@testing-library/react';
import type React from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, test, vi } from 'vitest';

import { CustomPagination } from './CustomPagination';
import type { PropsWithChildren } from 'react';

vi.mock('../ui/button', () => ({
  Button: ({children, ...props}: PropsWithChildren) => (<button {...props} >{children}</button>),
}));

const renderWithRouter = (component: React.ReactElement, initialEntries?: string[]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      {component}
    </MemoryRouter>
  );
}

describe('CustomPagination', () => {
  test('should render with default values', () => {
    renderWithRouter(<CustomPagination totalPages={5} />);
    expect(screen.getByText('Anterior')).toBeDefined();
    expect(screen.getByText('Siguiente')).toBeDefined();

    expect(screen.getByText('1')).toBeDefined();
    expect(screen.getByText('2')).toBeDefined();
    expect(screen.getByText('3')).toBeDefined();
    expect(screen.getByText('4')).toBeDefined();
    expect(screen.getByText('5')).toBeDefined();
  });

  test('should disable previous button when page is 1', () => {
    renderWithRouter(<CustomPagination totalPages={5} />);

    const prevButton = screen.getByText('Anterior');
    expect(prevButton.getAttributeNames()).toContain('disabled');
  });

  test('should disable next button when page is last', () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=5']);

    const nextButton = screen.getByText('Siguiente');
    expect(nextButton.getAttributeNames()).toContain('disabled');
  });

  test('should disable button page when we are in the selected page', () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=3']);

    const pageButton1 = screen.getByText('3');
    const pageButton2 = screen.getByText('4');

    expect(pageButton1.getAttribute('variant')).toContain('default');
    expect(pageButton2.getAttribute('variant')).toContain('outline');
  });

  test('should change page when click on number button', () => {
    renderWithRouter(<CustomPagination totalPages={10} />, ['/?page=3']);

    const pageButton1 = screen.getByText('3');
    const pageButton2 = screen.getByText('4');

    expect(pageButton1.getAttribute('variant')).toContain('default');
    expect(pageButton2.getAttribute('variant')).toContain('outline');
    
    fireEvent.click(pageButton2);

    expect(pageButton1.getAttribute('variant')).toContain('outline');
    expect(pageButton2.getAttribute('variant')).toContain('default');
  });
});