<script setup lang="ts">
import { LoaderCircleIcon, MailPlusIcon } from '@lucide/vue'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { z } from 'zod'

import { TextareaField, TextField } from '@components/forms'
import { BaseButton, BaseCard, BaseIcon } from '@components/ui'

const { t } = useI18n()

const titleId = useId()

const formElement = useTemplateRef<HTMLFormElement>('form')
const successElement = useTemplateRef<HTMLElement>('success')

const isSent = ref<boolean>(false)
const isShaking = ref<boolean>(false)

const formSchema = computed(() =>
	toTypedSchema(
		z.object({
			name: z.string().min(1, t('pages.landing.contact.form.errors.nameRequired')),
			email: z.string().email(t('pages.landing.contact.form.errors.emailInvalid')),
			message: z.string().min(1, t('pages.landing.contact.form.errors.messageRequired')),
		}),
	),
)

const { handleSubmit, isSubmitting, resetForm } = useForm({
	validationSchema: formSchema,
	initialValues: {
		name: '',
		email: '',
		message: '',
	},
})

const onSubmit = handleSubmit(
	async (data) => {
		console.log(data)

		isSent.value = true

		await nextTick()
		successElement.value?.focus()
	},
	async () => {
		isShaking.value = true

		await nextTick()
		formElement.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
	},
)

async function startNewMessage(): Promise<void> {
	resetForm()
	isSent.value = false

	await nextTick()
	formElement.value?.querySelector<HTMLElement>('input')?.focus()
}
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
			v-if="!isSent"
			ref="form"
			class="contact-form__form"
			:class="{ 'contact-form__form--shaking': isShaking }"
			novalidate
			:aria-labelledby="titleId"
			@submit="onSubmit"
			@animationend="isShaking = false"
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
				:disabled="isSubmitting"
			>
				<BaseIcon
					v-if="isSubmitting"
					:icon="LoaderCircleIcon"
					:size="20"
					class="contact-form__spinner"
				/>

				{{
					isSubmitting
						? t('pages.landing.contact.form.sending')
						: t('pages.landing.contact.form.submit')
				}}
			</BaseButton>
		</form>

		<div
			v-else
			class="contact-form__success"
		>
			<p
				ref="success"
				class="contact-form__success-message"
				tabindex="-1"
			>
				{{ t('pages.landing.contact.form.success') }}
			</p>

			<BaseButton
				variant="outline"
				size="lg"
				class="contact-form__submit"
				@click="startNewMessage"
			>
				<BaseIcon :icon="MailPlusIcon" />

				{{ t('pages.landing.contact.form.newMessage') }}
			</BaseButton>
		</div>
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

	.contact-form__form--shaking :deep(.field--invalid) {
		animation: contact-form-shake var(--motion-medium) var(--ease-standard);
	}

	.contact-form__spinner {
		animation: contact-form-spin 1s linear infinite;
	}

	.contact-form__success {
		animation: contact-form-success var(--motion-medium) var(--ease-emphasis) both;
	}

	&__form,
	&__success {
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__submit {
		width: 100%;
	}
}

@keyframes contact-form-shake {
	20% {
		translate: calc(-1 * var(--spacing-1)) 0;
	}

	50% {
		translate: var(--spacing-1) 0;
	}

	80% {
		translate: calc(-0.5 * var(--spacing-1)) 0;
	}
}

@keyframes contact-form-spin {
	to {
		rotate: 1turn;
	}
}

@keyframes contact-form-success {
	from {
		translate: 0 var(--spacing-2);
		opacity: 0;
	}
}
</style>
