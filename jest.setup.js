import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';
import { server } from './src/mocks/server';

// Los mocks tienen retraso, así que las búsquedas asíncronas esperan hasta 5 s
configure({ asyncUtilTimeout: 5000 });

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
