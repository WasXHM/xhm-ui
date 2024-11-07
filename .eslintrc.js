const OFF = 0;
const WARNING = 1;
const ERROR = 2;

module.exports = {
    parser: 'babel-eslint',
    env: {
        browser: true,
        es2021: true
    },
    extends: [
        // 'eslint:recommended',
        'plugin:react/recommended',
        // 'plugin:prettier/recommended',
        'plugin:react-hooks/recommended'
    ],
    parserOptions: {
        ecmaFeatures: {
            jsx: true
        },
        ecmaVersion: 12,
        sourceType: 'module'
    },
    plugins: ['react', 'react-hooks'],
    rules: {
        eqeqeq: [ERROR, 'always'],
        quotes: [ERROR, 'single'],
        semi: [ERROR, 'always'],
        'space-infix-ops': ERROR,
        'prefer-spread': ERROR,
        'no-multi-spaces': ERROR,
        'class-methods-use-this': OFF, // WARNING,
        'arrow-parens': [ERROR, 'as-needed'],
        'react/display-name': OFF,
        'no-var': ERROR,
        'react-hooks/rules-of-hooks': ERROR,
        'react-hooks/exhaustive-deps': ERROR,
        'react/self-closing-comp': ERROR,
        'react/jsx-boolean-value': ERROR,
        'react/jsx-pascal-case': ERROR,
        'react/jsx-curly-brace-presence': ERROR,
        'react/no-deprecated': OFF,
        'prettier/prettier': OFF
    },
    settings: {
        react: {
            version: 'detect'
        }
    },
    // https://eslint.org/docs/user-guide/configuring/language-options#using-configuration-files-1
    globals: {
        __dirname: 'readonly',
        require: 'readonly',
        module: 'readonly'
    },
    // extends: '@cc/eslint-config-react',
    overrides: [
        {
          files: ['src/**/*.ts', 'src/**/*.tsx'],
          parser: '@typescript-eslint/parser',
          extends: [
            'plugin:react/recommended',
            'plugin:@typescript-eslint/recommended',
          ],
          parserOptions: {
            sourceType: 'module',
            project: './tsconfig.json',
          },
          rules : {
            'semi': OFF,
            'react/display-name': OFF,
            'no-undef': 'off',
            'indent': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-namespace': 'off',
          }
        }
      ]
};
