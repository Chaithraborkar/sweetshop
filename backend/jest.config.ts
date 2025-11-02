// backend/jest.config.ts

export default {
    preset: 'ts-jest',
    testEnvironment: 'node',
    // Look for files ending with .test.ts in the __tests__ directory
    testMatch: ['**/__tests__/**/*.test.ts'],
    moduleFileExtensions: ['ts', 'js', 'json', 'node'],
    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
    clearMocks: true
};