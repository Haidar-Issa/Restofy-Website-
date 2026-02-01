import globals from "globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

// Resolve __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize FlatCompat for backward compatibility
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

export default [
    // Include "eslint:recommended" rules
    ...compat.extends("eslint:recommended"),

    // Include Next.js rules (core-web-vitals and TypeScript support)
    ...compat.extends("next/core-web-vitals", "next/typescript"),

    // Custom configuration
    {
        languageOptions: {
            ecmaVersion: 2021, // ES2021 (modern syntax)
            sourceType: "module", // Enable ESM
            globals: {
                ...globals.browser, // Add browser globals
            },
        },
        rules: {
            "no-unused-vars": "warn", // Warn on unused variables
            "no-console": "off",     // Allow console statements
        },
    },
];
