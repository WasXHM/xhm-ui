import '@testing-library/jest-dom';

// jsdom intentionally omits the legacy document.all collection, while the
// current modal manager still reads it during module initialization.
Object.defineProperty(document, 'all', {
    configurable: true,
    get: () => document.querySelectorAll('*')
});

Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: jest.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn()
    }))
});

class ResizeObserverMock {
    observe = jest.fn();
    unobserve = jest.fn();
    disconnect = jest.fn();
}

global.ResizeObserver = ResizeObserverMock;

Object.defineProperty(window, 'requestAnimationFrame', {
    configurable: true,
    writable: true,
    value: callback => window.setTimeout(callback, 0)
});

Object.defineProperty(window, 'cancelAnimationFrame', {
    configurable: true,
    writable: true,
    value: timerId => window.clearTimeout(timerId)
});

Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: jest.fn()
});

Object.defineProperty(HTMLElement.prototype, 'scrollIntoViewIfNeeded', {
    configurable: true,
    value: jest.fn()
});

afterEach(() => {
    jest.useRealTimers();
});
