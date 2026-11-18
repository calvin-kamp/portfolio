import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from 'eslint-config-prettier/flat'
import pluginOxlint from 'eslint-plugin-oxlint'
import pluginPerfectionist from 'eslint-plugin-perfectionist'
import pluginVue from 'eslint-plugin-vue'
import pluginVueA11y from 'eslint-plugin-vuejs-accessibility'
import { globalIgnores } from 'eslint/config'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
	{
		name: 'app/files-to-lint',
		files: ['**/*.{vue,ts,mts,tsx}'],
	},

	globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

	...pluginVue.configs['flat/recommended'],
	vueTsConfigs.recommended,

	...pluginVueA11y.configs['flat/recommended'],

	{
		name: 'app/vue-rules',
		files: ['**/*.vue'],
		rules: {
			'vue/component-name-in-template-casing': [
				'error',
				'PascalCase',
				{ registeredComponentsOnly: false },
			],

			'vue/no-undef-components': 'error',

			'vue/no-unused-properties': [
				'error',
				{ groups: ['props', 'setup'], deepData: false, ignorePublicMembers: true },
			],

			'vue/define-macros-order': [
				'error',
				{
					order: [
						'defineOptions',
						'defineProps',
						'defineEmits',
						'defineSlots',
						'defineModel',
					],
				},
			],

			'vue/no-ref-object-reactivity-loss': 'error',

			'vue/require-typed-ref': 'error',

			'vue/no-required-prop-with-default': 'error',

			'vue/prefer-true-attribute-shorthand': ['error', 'always'],

			'vue/prefer-prop-type-boolean-first': 'error',

			'vue/block-lang': ['error', { script: { lang: 'ts' }, style: { lang: 'scss' } }],

			'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],

			'vue/enforce-style-attribute': ['error', { allow: ['scoped'] }],

			'vue/no-empty-component-block': 'warn',

			'vue/no-bare-strings-in-template': 'error',

			'vue/component-api-style': ['error', ['script-setup']],

			'vue/define-props-declaration': ['error', 'type-based'],

			'vue/no-unused-refs': 'error',

			'vue/no-useless-v-bind': 'error',

			'vue/html-button-has-type': 'error',

			'vuejs-accessibility/label-has-for': [
				'error',
				{ required: { some: ['nesting', 'id'] } },
			],
		},
	},

	{
		name: 'app/imports',
		files: ['**/*.{vue,ts,mts,tsx}'],
		plugins: { perfectionist: pluginPerfectionist },
		rules: {
			// Types always in their own `import type` statement, never mixed with values.
			'@typescript-eslint/consistent-type-imports': [
				'error',
				{ prefer: 'type-imports', fixStyle: 'separate-type-imports' },
			],

			// Groups separated by one empty line:
			// types → node builtins → packages → components → composables → own modules → styles
			'perfectionist/sort-imports': [
				'error',
				{
					type: 'natural',
					internalPattern: [
						'^@(api|lib|data|utils|views|styles|stores|assets|features|interfaces|components|composables)?/',
					],
					customGroups: [
						{ groupName: 'types', modifiers: ['type'] },
						{
							groupName: 'components',
							elementNamePattern: ['^@components/', '\\.vue$'],
						},
						{ groupName: 'composables', elementNamePattern: '^@composables/' },
					],
					groups: [
						'types',
						'builtin',
						'external',
						'components',
						'composables',
						['internal', 'parent', 'sibling', 'index'],
						'side-effect-style',
						'unknown',
					],
					newlinesBetween: 1,
				},
			],
		},
	},

	...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

	skipFormatting,
)
