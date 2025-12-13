import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { WelcomeCourt } from './WelcomeCourt';

describe('WelcomeCourt', () => {
    test('debería renderizar el título de bienvenida', () => {
        render(<WelcomeCourt />);

        expect(screen.getByText('🎾 Club de Tenis DAW')).toBeDefined();
    });

    test('debería renderizar la imagen de Nadal', () => {
        render(<WelcomeCourt />);
       
        const imagen = screen.getByAltText('Rafa Nadal');
        expect(imagen).toBeDefined();
    });
});