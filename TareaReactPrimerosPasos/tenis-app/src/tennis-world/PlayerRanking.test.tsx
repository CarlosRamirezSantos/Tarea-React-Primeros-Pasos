import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { PlayerRanking } from './PlayerRanking';

describe('PlayerRanking', () => {
    test('debería mostrar la lista inicial de jugadores', () => {
        render(<PlayerRanking />);
       
        expect(screen.getByText(/Carlos Alcaraz/i)).toBeDefined();
        expect(screen.getByText(/Novak Djokovic/i)).toBeDefined();
        expect(screen.getByText(/Rafa Nadal/i)).toBeDefined();
    });

    test('debería renderizar 4 elementos en la lista', () => {
        render(<PlayerRanking />);
        
        const items = screen.getAllByRole('listitem');
        expect(items.length).toBe(4);
    });
});