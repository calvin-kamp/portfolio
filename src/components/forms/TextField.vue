<script setup lang="ts">
import { CircleAlertIcon } from '@lucide/vue'
import { Field as VeeField } from 'vee-validate'
import { useId } from 'vue'

import { BaseIcon } from '@components/ui'

interface Props {
	fieldName: string
	label: string
	type?: 'text' | 'email'
}

const props = withDefaults(defineProps<Props>(), {
	type: 'text',
})

const fieldId = `field-${useId()}`
const errorId = `${fieldId}-error`
</script>

<template>
	<VeeField
		v-slot="{ field, errors }"
		:name="fieldName"
	>
		<div
			class="field"
			role="group"
			:aria-invalid="!!errors"
		>
			<!-- eslint-disable vuejs-accessibility/label-has-for-->
			<label
				:for="fieldId"
				class="field__label"
			>
				{{ props.label }}
			</label>
			<!-- eslint-enable vuejs-accessibility/label-has-for-->

			<input
				:id="fieldId"
				v-bind="field"
				:type="props.type"
				class="field__control"
			/>

			<div
				v-if="errors.length"
				:id="errorId"
				role="alert"
				class="field__errors"
			>
				<BaseIcon
					:icon="CircleAlertIcon"
					:size="20"
					class="field__error-icon"
				/>

				<p
					v-if="errors.length === 1"
					class="field__error-message"
				>
					{{ errors[0] }}
				</p>

				<ul
					v-else
					class="field__error-list"
				>
					<li
						v-for="message in errors"
						:key="message"
						class="field__error-message"
					>
						{{ message }}
					</li>
				</ul>
			</div>
		</div>
	</VeeField>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.field {
	@include flex($direction: column, $gap: var(--spacing-2));

	&__label {
		@include text-style("ui-sm");
	}

	&__control {
		@include flex($items: center);

		height: $touch-target;
		padding-inline: var(--spacing-4);
		border: $border-width-strong solid var(--color-input-border);
	}

	&__errors {
		@include flex($gap: var(--spacing-2));
		@include text-style("ui-sm");
	}

	&__error-icon {
		margin-block-start: get-rem(2px);
	}
}
</style>
