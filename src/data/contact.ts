import type { ContactChannel } from '@interfaces/contact'

import { MailIcon, PhoneIcon } from '@lucide/vue'

import { GitHubIcon, LinkedInIcon } from '@components/icons'

import { toDisplayUrl } from '@utils/format'

export const contactChannels: ContactChannel[] = [
	{
		i18nKey: 'phone',
		icon: PhoneIcon,
		href: `tel:${'+4915759184502'}`,
		value: '+49 157 59184502',
	},
	{
		i18nKey: 'email',
		icon: MailIcon,
		href: `mailto:${'calvin.kamp6696@gmail.com'}`,
		value: 'calvin.kamp6696@gmail.com',
	},
	{
		i18nKey: 'linkedin',
		icon: LinkedInIcon,
		href: 'https://www.linkedin.com/in/calvin-kamp/',
		value: toDisplayUrl('https://www.linkedin.com/in/calvin-kamp/'),
	},
	{
		i18nKey: 'github',
		icon: GitHubIcon,
		href: 'https://www.github.com/calvin-kamp',
		value: toDisplayUrl('https://www.github.com/calvin-kamp'),
	},
]
