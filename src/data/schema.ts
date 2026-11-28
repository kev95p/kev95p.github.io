import { getImage } from 'astro:assets';
import profilePhoto from '../assets/profile-photo.jpg';
import { homePath, type Lang } from '../i18n/ui';
import { getProfile } from './profile';

type JsonLd = Record<string, unknown>;

/** Builds the schema.org graph for the home page (ProfilePage about a Person, plus projects). */
export async function homeSchema(options: {
	lang: Lang;
	site: URL;
	title: string;
	description: string;
}): Promise<JsonLd> {
	const { lang, site, title, description } = options;
	const profile = getProfile(lang);
	const abs = (path: string) => new URL(path, site).href;

	const pageUrl = abs(homePath(lang));
	const personId = abs('/#person');
	const websiteId = abs('/#website');
	const photo = await getImage({ src: profilePhoto, width: 400, height: 400, format: 'webp' });
	const current = profile.experiences.find((exp) => exp.current);

	const person: JsonLd = {
		'@type': 'Person',
		'@id': personId,
		name: profile.name,
		jobTitle: profile.title,
		description: profile.introduction,
		url: pageUrl,
		image: abs(photo.src),
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'San Salvador',
			addressCountry: 'SV',
		},
		alumniOf: profile.education.map((item) => ({
			'@type': 'CollegeOrUniversity',
			name: item.institution,
		})),
		...(current && { worksFor: { '@type': 'Organization', name: current.company } }),
		knowsAbout: profile.skillCategories.flatMap((category) => category.skills),
		knowsLanguage: ['es', 'en'],
		hasCredential: profile.certifications.map((cert) => ({
			'@type': 'EducationalOccupationalCredential',
			name: cert.name,
			credentialCategory: 'certificate',
		})),
		sameAs: profile.socialLinks.map((link) => link.href),
	};

	const projects: JsonLd[] = profile.projects.map((project) => ({
		'@type': 'SoftwareSourceCode',
		name: project.name,
		description: project.summary,
		codeRepository: project.href,
		keywords: project.stack,
		author: { '@id': personId },
	}));

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': websiteId,
				url: abs('/'),
				name: profile.name,
				inLanguage: ['en', 'es'],
				publisher: { '@id': personId },
			},
			{
				'@type': 'ProfilePage',
				'@id': `${pageUrl}#profilepage`,
				url: pageUrl,
				name: title,
				description,
				inLanguage: lang,
				isPartOf: { '@id': websiteId },
				mainEntity: person,
			},
			...projects,
		],
	};
}
