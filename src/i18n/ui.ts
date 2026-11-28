export const languages = {
	en: 'English',
	es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Resolves Astro.currentLocale (or anything else) to a supported language. */
export function getLang(locale: string | undefined): Lang {
	return locale && locale in languages ? (locale as Lang) : defaultLang;
}

/** Path of the home page in a given language (default language has no prefix). */
export function homePath(lang: Lang): string {
	return lang === defaultLang ? '/' : `/${lang}/`;
}

const ui = {
	en: {
		skipLink: 'Skip to main content',
		metaTitle: 'Kevin Pleitez | Fullstack & Mobile Developer in El Salvador',
		metaDescription:
			'Fullstack & Mobile Developer in San Salvador with 7+ years in iOS, Android, Flutter, Node.js and Java. Open to remote roles and freelance projects.',
		notFoundTitle: 'Page not found | Kevin Pleitez',
		notFoundHeading: 'Page not found',
		notFoundText: "The page you're looking for doesn't exist or has moved.",
		notFoundHome: 'Go to the home page',
		languageSwitch: 'Language',
		highlightLine: 'Highlight a line',
		emailMe: 'Email me',
		experience: 'Experience',
		today: 'Today',
		forClient: 'for',
		linesPrefix: 'Lines:',
		since: 'since',
		selectedWork: 'Selected work',
		sourceOnGitHub: 'Source on GitHub',
		hardwareMonitorAlt:
			'The Simple Hardware Monitor app running on a wide display inside a PC case, showing a RAM gauge at 10.8 GB.',
		skills: 'Skills',
		education: 'Education',
		certifications: 'Certifications',
		getInTouch: 'Get in Touch',
		contactPitch:
			"Hiring for a mobile, backend, or fullstack role, or need an app built end to end? Email me and I'll get back to you.",
	},
	es: {
		skipLink: 'Saltar al contenido principal',
		metaTitle: 'Kevin Pleitez | Desarrollador Fullstack y Mobile en El Salvador',
		metaDescription:
			'Desarrollador Fullstack y Mobile en San Salvador con más de 7 años en iOS, Android, Flutter, Node.js y Java. Disponible para empleo remoto y freelance.',
		notFoundTitle: 'Página no encontrada | Kevin Pleitez',
		notFoundHeading: 'Página no encontrada',
		notFoundText: 'La página que buscas no existe o fue movida.',
		notFoundHome: 'Ir al inicio',
		languageSwitch: 'Idioma',
		highlightLine: 'Resaltar una línea',
		emailMe: 'Escríbeme',
		experience: 'Experiencia',
		today: 'Hoy',
		forClient: 'para',
		linesPrefix: 'Líneas:',
		since: 'desde',
		selectedWork: 'Proyectos destacados',
		sourceOnGitHub: 'Código en GitHub',
		hardwareMonitorAlt:
			'La app Simple Hardware Monitor funcionando en una pantalla alargada dentro de un gabinete de PC, con un indicador de RAM en 10.8 GB.',
		skills: 'Habilidades',
		education: 'Educación',
		certifications: 'Certificaciones',
		getInTouch: 'Hablemos',
		contactPitch:
			'¿Buscas a alguien para un puesto mobile, backend o fullstack, o necesitas una app de punta a punta? Escríbeme y te respondo.',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
	return (key: UiKey): string => ui[lang][key];
}
