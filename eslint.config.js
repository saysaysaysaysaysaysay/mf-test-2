import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import stylistic from '@stylistic/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import pluginQuery from '@tanstack/eslint-plugin-query';

export default tseslint.config(
  { ignores: ['dist', 'eslint.config.js', '**/*.module.css.d.ts', '.__mf__temp'] },
  {
    settings: {
      react: { version: '19' },
      'import/resolver': {
        typescript: {
          project: ['./tsconfig.node.json', './tsconfig.app.json'],
        },
      },
    },
    files: ['**/*.{js,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  importPlugin.flatConfigs.recommended,
  pluginQuery.configs['flat/recommended'],
  stylistic.configs['recommended-flat'],

  {
    plugins: {
      react: react,
      '@stylistic': stylistic,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh.configs.vite,
    },
  },

  {
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,

      // common
      curly: ['error'],
      camelcase: ['error'],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportAllDeclaration',
          message: 'Экспорт со звездочкой запрещен',
        },
      ],

      // import
      'import/no-default-export': ['error'],
      'import/no-duplicates': ['error'],
      'import/no-unresolved': [2, { caseSensitive: false }],
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          distinctGroup: false,
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],

      // @typescript-eslint
      '@typescript-eslint/consistent-type-definitions': ['off'],
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: false,
        },
      ],

      // @stylistic
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/semi-spacing': ['error'],
      '@stylistic/semi-style': ['error', 'last'],
      '@stylistic/max-len': [
        'error',
        {
          code: 120,
          tabWidth: 2,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
        },
      ],
      '@stylistic/member-delimiter-style': [
        'error',
        {
          multiline: {
            delimiter: 'semi',
            requireLast: true,
          },
          singleline: {
            delimiter: 'semi',
            requireLast: false,
          },
          multilineDetection: 'brackets',
        },
      ],
      '@stylistic/arrow-parens': ['error', 'always'], // Требует скобки вокруг параметров стрелочных функций.
      '@stylistic/template-curly-spacing': 'error', // Требует или запрещает пробелы вокруг встраиваемых выражений в шаблонных строках.
      '@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 2 }], // Требует новой строки после каждого вызова метода в цепочке, но игнорирует цепочки с глубиной 2 и менее.
      '@stylistic/one-var-declaration-per-line': ['error', 'always'], // Требует объявление каждой переменной на новой строке.
      '@stylistic/no-multiple-empty-lines': ['error', { max: 2, maxBOF: 0 }], // Запрещает более двух пустых строк подряд, без пустых строк в начале файла.
      '@stylistic/jsx-tag-spacing': [
        'error',
        {
          // Контролирует пробелы в тегах JSX
          closingSlash: 'never', // Не требует пробела перед закрывающим слэшем для самозакрывающихся тегов.
          beforeSelfClosing: 'proportional-always', // Требует пробел перед самозакрывающимся тегом (пропорционально).
          afterOpening: 'never', // Не требует пробела после открывающего тега.
          beforeClosing: 'proportional-always', // Требует пробел перед закрывающим тегом (пропорционально).
        },
      ],
      '@stylistic/jsx-closing-bracket-location': ['error', 'line-aligned'], // Требует, чтобы закрывающая скобка JSX-элемента была выровнена по одной линии с последним атрибутом или с закрывающим тегом.
      '@stylistic/jsx-curly-newline': [
        'error',
        {
          // Контролирует разрывы строк внутри фигурных скобок в атрибутах JSX
          multiline: 'consistent', // Требует согласованности в разрывах строк для многострочных выражений.
          singleline: 'consistent', // Требует согласованности в разрывах строк для однострочных выражений.
        },
      ],
      '@stylistic/jsx-first-prop-new-line': ['error', 'multiline-multiprop'], // Требует размещения первого атрибута на новой строке, если компонент JSX имеет несколько атрибутов и выражения на нескольких строках.
      '@stylistic/jsx-one-expression-per-line': [
        'error',
        {
          // Требует одну JSX-выражение на строку
          allow: 'single-line', // Разрешает несколько выражений на одной строке, если они все на одной строке.
        },
      ],
      '@stylistic/jsx-pascal-case': [
        'error',
        {
          // Требует использования PascalCase для пользовательских компонентов JSX
          allowNamespace: true, // Разрешает использование имен с префиксом для пространства имен (например, `MyNamespace.MyComponent`).
        },
      ],
      '@stylistic/jsx-self-closing-comp': [
        'error',
        {
          // Запрещает лишние закрывающие теги для компонентов без детей в JSX
          component: true, // Требует самозакрывающихся тегов для компонентов JSX.
          html: true, // Требует самозакрывающихся тегов для HTML-тегов.
        },
      ],
      '@stylistic/jsx-sort-props': [
        'error',
        {
          // Требует сортировки атрибутов JSX по алфавиту
          shorthandLast: true, // Сортирует шорткоды (сокращенные атрибуты) в конце списка атрибутов.
        },
      ],
      '@stylistic/jsx-wrap-multilines': [
        'error',
        {
          // Требует оборачивания многострочных выражений в JSX в круглые скобки
          arrow: 'parens-new-line', // Требует круглых скобок для стрелочных функций на новой строке.
          assignment: 'parens-new-line', // Требует круглых скобок для присваиваний на новой строке.
          condition: 'parens-new-line', // Требует круглых скобок для условий (if/else) на новой строке.
          declaration: 'parens-new-line', // Требует круглых скобок для деклараций на новой строке.
          logical: 'parens-new-line', // Требует круглых скобок для логических операций на новой строке.
          prop: 'parens-new-line', // Требует круглых скобок для свойств на новой строке.
          propertyValue: 'parens', // Требует круглых скобок для значений свойств.
          return: 'parens-new-line', // Требует круглых скобок для выражений return на новой строке.
        },
      ],
      'id-length': 'error', // Требует соблюдения минимальной и максимальной длины идентификаторов (имён переменных, функций и т.д.).
      'no-useless-concat': 'error', // Запрещает ненужную конкатенацию литералов или шаблонных строк.
      'prefer-template': 'error', // Требует использования шаблонных строк вместо конкатенации строк.
      'prefer-arrow-callback': ['error'], // Требует использования стрелочных функций вместо обычных функций в качестве колбеков.
      'one-var': ['error', 'never'], // Запрещает объявление нескольких переменных в одной строке.
      // react
      'react/destructuring-assignment': [
        'warn',
        'always',
        {
          ignoreClassFields: true,
        },
      ], // Предупреждает при отсутствии деструктуризации в присваивании (например, `const { prop } = obj`), но игнорирует поля классов.
      'react/display-name': [
        'error',
        {
          checkContextObjects: false,
        },
      ], // Требует указания имени компонента (displayName) для всех компонентов, кроме тех, которые используют context.
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ], // Требует, чтобы все функциональные компоненты (и именованные, и безымянные) использовали стрелочные функции.
      'react/hook-use-state': [
        'error',
        {
          allowDestructuredState: true,
        },
      ], // Требует использовать хук useState, но разрешает деструктурирование состояния.
      'react/iframe-missing-sandbox': 'warn', // Предупреждает, если тег `<iframe>` не имеет атрибута `sandbox` для безопасности.
      'react/jsx-boolean-value': ['error', 'never'], // Требует использовать булевы значения без явного указания `true` (например, `<input checked />`, а не `<input checked={true} />`).
      'react/jsx-no-constructed-context-values': 'warn', // Предупреждает, если передаются значения, созданные в момент рендеринга, в `Context.Provider`.
      'react/jsx-no-useless-fragment': 'error', // Запрещает использование ненужных фрагментов (например, `<></>`, когда можно обойтись без фрагмента).
      'react/no-access-state-in-setstate': 'warn', // Предупреждает, если используется состояние в методе `setState`.
      'react/no-danger-with-children': 'error', // Запрещает использование dangerouslySetInnerHTML с дочерними элементами, так как это может привести к уязвимостям.
      'react/no-danger': 'error', // Запрещает использование dangerouslySetInnerHTML, так как это может быть небезопасно.
      'react/no-object-type-as-default-prop': 'error', // Запрещает использование типа `Object` в качестве значения по умолчанию для пропса, так как это может вызвать проблемы с типами в TypeScript.
    },
  },
);
