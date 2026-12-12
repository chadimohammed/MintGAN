// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MintGAN title', () => {
    render(<App />);
    const titleElement = screen.getByText(/MintGAN/i);
    expect(titleElement).toBeInTheDocument();
});
