import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('portafolio', () => {
  it('explica el despliegue y muestra las cuatro etapas del pipeline', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('De una idea a la nube');
    expect(screen.getByRole('heading', { name: 'Pruebas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Imagen' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Despliegue' })).toBeInTheDocument();
    expect(screen.getByText(/Docker Hub y Oracle Cloud/)).toBeInTheDocument();
  });
});
