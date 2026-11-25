<script setup lang="ts">
import { CircleAlertIcon } from '@lucide/vue'
import { Field as VeeField } from 'vee-validate'
import { useId } from 'vue'

import { BaseIcon } from '@components/ui'

interface Props {
	fieldName: string
	label: string
	type?: 'text' | 'email'
	autocomplete?: 'name' | 'email'
	required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	type: 'text',
	autocomplete: undefined,
	required: false,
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
			:class="{ 'field--invalid': errors.length > 0 }"
		>
			<label
				:for="fieldId"
				class="field__label"
			>
				{{ props.label }}
			</label>

			<input
				:id="fieldId"
				v-bind="field"
				:type="props.type"
				:autocomplete="props.autocomplete"
				:required="props.required"
				class="field__control"
				:aria-invalid="errors.length > 0"
				:aria-describedby="errors.length ? errorId : undefined"
			/>

			<div
				v-if="errors.length"
				:id="errorId"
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
