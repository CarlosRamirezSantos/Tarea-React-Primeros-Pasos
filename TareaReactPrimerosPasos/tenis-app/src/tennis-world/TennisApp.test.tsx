import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { TennisApp } from './TennisApp';

describe('TennisApp (Componente Principal)', () => {
    test('debería renderizar todos los sub-componentes', () => {
        render(<TennisApp />);

        expect(screen.getByText('🎾 Club de Tenis DAW')).toBeDefined();

        expect(screen.getByText('Marcador en vivo')).toBeDefined();

        expect(screen.getByText(/Ranking ATP/i)).toBeDefined();
    });
});