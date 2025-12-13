import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { MatchScore } from './MatchScore';

describe('Marcador de Tenis', () => {
    test('debería empezar con marcador a 0', () => {
        render(<MatchScore />);
    
        expect(screen.getByText('Local: 0')).toBeDefined();
        expect(screen.getByText('Visitante: 0')).toBeDefined();
    });

    test('debería sumar puntos al local', () => {
        render(<MatchScore />);
        const botonLocal = screen.getByText('Punto Local');
    
        fireEvent.click(botonLocal);

        expect(screen.getByText('Local: 15')).toBeDefined();
    });
});