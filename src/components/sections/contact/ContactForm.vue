<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { computed, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { z } from 'zod'

import { TextareaField, TextField } from '@components/forms'
import { BaseButton, BaseCard } from '@components/ui'

const { t } = useI18n()

const titleId = useId()

const formSchema = computed(() =>
	toTypedSchema(
		z.object({
			name: z.string().min(1, t('pages.landing.contact.form.errors.nameRequired')),
			email: z.string().email(t('pages.landing.contact.form.errors.emailInvalid')),
			message: z.string().min(1, t('pages.landing.contact.form.errors.messageRequired')),
		}),
	),
)

const { handleSubmit } = useForm({
	validationSchema: formSchema,
	initialValues: {
		name: '',
		email: '',
		message: '',
	},
})

const onSubmit = handleSubmit((data) => {
	console.log(data)
})
</script>

<template>
	<BaseCard class="contact-form">
		<h3
			:id="titleId"
			class="contact-form__title"
		>
			{{ t('pages.landing.contact.form.title') }}
		</h3>

		<form
			class="contact-form__form"
			novalidate
			:aria-labelledby="titleId"
			@submit="onSubmit"
		>
			<TextField
				field-name="name"
				:label="t('pages.landing.contact.form.name')"
			/>

			<TextField
				field-name="email"
				:label="t('pages.landing.contact.form.email')"
				type="email"
			/>

			<TextareaField
				field-name="message"
				:label="t('pages.landing.contact.form.message')"
			/>

			<BaseButton
				type="submit"
				size="lg"
				class="contact-form__submit"
			>
				{{ t('pages.landing.contact.form.submit') }}
			</BaseButton>
		</form>
	</BaseCard>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.contact-form {
	background-color: var(--color-card);
	color: var(--color-foreground);

	@include breakpoint(lg) {
		justify-content: space-between;
		height: 100%;
	}

	&__form {
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__submit {
		width: 100%;
	}
}
</style>
