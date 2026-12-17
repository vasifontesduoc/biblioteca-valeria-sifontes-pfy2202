import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Mismos handlers que el navegador, pero para Jest
export const server = setupServer(...handlers);
