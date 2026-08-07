process.env.TZ = 'UTC';

module.exports = {
    testEnvironment: 'jsdom',
    roots: ['<rootDir>/src', '<rootDir>/tests'],
    testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
    setupFilesAfterEnv: ['<rootDir>/tests/setupTests.js'],
    transform: {
        '^.+\\.[jt]sx?$': [
            'babel-jest',
            {
                babelrc: false,
                configFile: false,
                presets: [
                    ['@babel/preset-env', { targets: { node: 'current' }, modules: 'commonjs' }],
                    ['@babel/preset-react', { runtime: 'classic' }],
                    '@babel/preset-typescript'
                ]
            }
        ]
    },
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@$': '<rootDir>/src',
        '^xhm-ui$': '<rootDir>/src/index.js',
        '^xhm-ui/(.*)$': '<rootDir>/src/$1',
        '\\.(css|less|scss|sass)$': '<rootDir>/tests/mocks/styleMock.js',
        '\\.(bmp|gif|jpe?g|png|svg|eot|otf|ttf|woff2?)$': '<rootDir>/tests/mocks/fileMock.js'
    },
    clearMocks: true,
    restoreMocks: true,
    coverageProvider: 'babel',
    collectCoverageFrom: [
        'src/components/**/*.{js,jsx,ts,tsx}',
        'src/core/**/*.{js,jsx,ts,tsx}',
        'src/utils/**/*.{js,jsx,ts,tsx}',
        '!src/components/table/backup/**',
        '!src/components/**/*_bak.js',
        '!src/components/**/*_rft.js',
        '!src/components/**/*.rft.js',
        '!src/**/*.d.ts'
    ],
    coverageDirectory: '<rootDir>/coverage',
    coverageReporters: ['text', 'html', 'lcov', 'json-summary'],
    coverageThreshold: {
        global: {
            statements: 25,
            branches: 16,
            functions: 22,
            lines: 26
        }
    }
};
