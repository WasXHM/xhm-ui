import React from 'react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

export * from '@testing-library/react';
export { userEvent };

export function renderWithRouter(ui, options = {}) {
    const { initialEntries = ['/'], ...renderOptions } = options;
    return render(ui, {
        wrapper: ({ children }) => (
            <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
        ),
        ...renderOptions
    });
}

export function createDeferred() {
    let resolve;
    let reject;
    const promise = new Promise((resolvePromise, rejectPromise) => {
        resolve = resolvePromise;
        reject = rejectPromise;
    });
    return { promise, resolve, reject };
}
