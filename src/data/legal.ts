import type { ContactChannel } from '@interfaces/contact'
import type { LegalSection } from '@interfaces/legal'

import { contactChannels } from '@data/contact'

export const legalAddress: string[] = ['Calvin Kamp', 'Elsternweg 2', '58119 Hagen', 'Deutschland']

export const legalContactChannels: ContactChannel[] = contactChannels.filter(
	(channel) => channel.i18nKey === 'phone' || channel.i18nKey === 'email',
)

export const legalNoticeSections: LegalSection[] = [
	{
		i18nKey: 'provider',
		paragraphs: [],
		hasAddress: true,
	},
	{
		i18nKey: 'copyright',
		paragraphs: ['content', 'trademarks'],
	},
	{
		i18nKey: 'links',
		paragraphs: ['text'],
	},
]

export const privacyPolicySections: LegalSection[] = [
	{
		i18nKey: 'controller',
		paragraphs: ['text'],
		hasAddress: true,
	},
	{
		i18nKey: 'general',
		paragraphs: ['definition', 'purpose', 'tracking'],
	},
	{
		i18nKey: 'hosting',
		paragraphs: ['provider', 'location', 'legalBasis'],
	},
	{
		i18nKey: 'logfiles',
		paragraphs: ['intro'],
		list: ['ip', 'country', 'time', 'request', 'status', 'browser'],
		paragraphsAfterList: ['purpose', 'storage', 'legalBasis'],
	},
	{
		i18nKey: 'cloudflare',
		paragraphs: ['provider', 'data', 'transfer', 'legalBasis'],
	},
	{
		i18nKey: 'contact',
		paragraphs: ['intro'],
		list: ['name', 'email', 'message'],
		paragraphsAfterList: ['delivery', 'storage', 'voluntary', 'legalBasis'],
	},
	{
		i18nKey: 'mailbox',
		paragraphs: ['provider', 'transfer'],
	},
	{
		i18nKey: 'browserStorage',
		paragraphs: ['text', 'legalBasis'],
	},
	{
		i18nKey: 'external',
		paragraphs: ['fonts', 'links'],
	},
	{
		i18nKey: 'recipients',
		paragraphs: ['text'],
	},
	{
		i18nKey: 'rights',
		paragraphs: ['intro'],
		list: ['access', 'rectification', 'erasure', 'restriction', 'portability', 'objection'],
		paragraphsAfterList: ['objection', 'request'],
	},
	{
		i18nKey: 'complaint',
		paragraphs: ['text'],
	},
	{
		i18nKey: 'changes',
		paragraphs: ['text', 'date'],
	},
]
