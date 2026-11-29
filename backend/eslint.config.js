const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
    rules: {
      // Leading underscore marks an intentionally unused argument.
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
];
