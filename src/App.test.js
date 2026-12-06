// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PulseGrid title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PulseGrid/i);
    expect(titleElement).toBeInTheDocument();
});
