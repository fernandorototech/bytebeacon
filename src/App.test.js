// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders bytebeacon title', () => {
    render(<App />);
    const titleElement = screen.getByText(/bytebeacon/i);
    expect(titleElement).toBeInTheDocument();
});
