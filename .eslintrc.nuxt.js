module.exports = {
  extends: ['./.nuxt/eslint.config.mjs'],
  rules: {
    // Deshabilitar reglas problemáticas para páginas de Nuxt
    'vue/multi-word-component-names': 'off',
    'vue/require-default-prop': 'warn',
    'vue/attributes-order': 'warn',
    'vue/html-self-closing': 'warn',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': 'warn',
    '@typescript-eslint/consistent-type-imports': 'warn'
  }
}
