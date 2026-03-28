import js from "@eslint/js";

/** @type {import("eslint").Linter.FlatConfig} */
export default [
    js.configs.recommended,
    {
        languageOptions: {
            globals: {
                document: "readonly",
                localStorage: "readonly",
                window: "readonly",
            },
        },
        rules: {
            "no-unused-vars": ["error", { "args": "after-used", "ignoreRestSiblings": false }],
            "semi": ["error", "always"],
            "quotes": ["error", "double"],
            "indent": ["error", 2],
            "comma-dangle": ["error", "always-multiline"],
            "object-curly-spacing": ["error", "always"],
            "array-bracket-spacing": ["error", "never"],
            "eqeqeq": ["error", "always"],
            "no-multi-spaces": "error",
            "keyword-spacing": ["error", { "before": true, "after": true }],
            "space-before-blocks": ["error", "always"],
            "space-infix-ops": "error",
        },
    },
];
