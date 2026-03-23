module.exports = { 
    roots: ["<rootDir>/src"], 
    testEnvironment: 'node', 
    setupFiles: ["<rootDir>/jest.setup.ts"],
    transform: {
        "^.+\\.tsx?$": ["ts-jest", {
            tsconfig: "tsconfig.json"
        }]
    },
    moduleNameMapper: {
        "^services/(.*)$": "<rootDir>/src/services/$1"
    },
    verbose: false, 
    collectCoverage: false
};