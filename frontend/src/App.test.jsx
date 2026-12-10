import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('pagina principal', () => {
  it('muestra el titulo y confirma que es una pagina React', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Hola, mundo' })).toBeInTheDocument();
    expect(screen.getByText(/Esta pagina estatica fue creada con React/)).toBeInTheDocument();
  });
});
