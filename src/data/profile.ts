import type { Lang } from '../i18n/ui';

/** The four lines of the career map. Order is the lane order everywhere. */
export type LineId = 'mobile' | 'backend' | 'web' | 'ai';

export interface Line {
	id: LineId;
	label: string;
	/** Year the line opened, shown at its start terminal on the map. */
	since: string;
}

const lineLabels: Record<Lang, Record<LineId, string>> = {
	en: { mobile: 'Mobile', backend: 'Backend', web: 'Web', ai: 'AI‑assisted' },
	es: { mobile: 'Móvil', backend: 'Backend', web: 'Web', ai: 'Con IA' },
};

const lineSince: Record<LineId, string> = {
	mobile: '2018',
	backend: '2018',
	web: '2018',
	ai: '2025',
};

const lineOrder: LineId[] = ['mobile', 'backend', 'web', 'ai'];

export function getLines(lang: Lang): Line[] {
	return lineOrder.map((id) => ({ id, label: lineLabels[lang][id], since: lineSince[id] }));
}

export interface Project {
	name: string;
	summary: string;
	stack: string[];
	href: string;
	lines: LineId[];
}

export interface SocialLink {
	label: string;
	href: string;
	icon: 'linkedin' | 'github' | 'website';
}

export interface EducationItem {
	institution: string;
	degree: string;
	location: string;
	years: string;
}

export interface ExperienceItem {
	company: string;
	role: string;
	period: string;
	/** Current job: used as `worksFor` in the structured data. */
	current?: boolean;
	/** End client the work was delivered to, when different from the employer. */
	client?: string;
	/** One-line summary of the role. Featured roles use it as the lead line. */
	summary: string;
	/** Featured roles get the full treatment: lead line plus up to 3 highlights. */
	featured?: boolean;
	highlights?: string[];
	/** Lines this station serves on the career map. */
	lines: LineId[];
}

export interface SkillCategory {
	category: string;
	skills: string[];
	/** Categories tied to a map line render in the legend; the rest apply across lines. */
	line?: LineId;
}

export interface Certification {
	name: string;
}

export interface Profile {
	name: string;
	title: string;
	tagline: string;
	location: string;
	/** Spoken languages, shown in the hero; stated once on the page. */
	languages: string;
	/** What the visitor can hire for; shown in the hero and at contact. */
	availability: string;
	email: string;
	website: string;
	introduction: string;
	education: EducationItem[];
	experiences: ExperienceItem[];
	projects: Project[];
	skillCategories: SkillCategory[];
	certifications: Certification[];
	socialLinks: SocialLink[];
}

const profileEn: Profile = {
	name: 'Kevin Pleitez',
	title: 'Fullstack Developer',
	tagline:
		'7+ years in Mobile (iOS, Android, Flutter), Backend (Node.js, Java, PHP) & AI‑Assisted Development',
	location: 'San Salvador, El Salvador',
	languages: 'Spanish (native), English (intermediate)',
	availability: 'Open to remote full-time roles and freelance projects.',
	email: 'pleitez95geova@gmail.com',
	website: 'https://me.kpleitez.dev',
	introduction:
		'Fullstack developer with 7+ years of experience building native and cross-platform mobile applications, scalable backend services, and enterprise web systems. Specialized in iOS (SwiftUI/UIKit), Android (Jetpack Compose/Kotlin), Flutter, Node.js (NestJS/Express), Java (Spring Boot), and PHP (Laravel). Proven track record leading architecture decisions, integrating AI-assisted development workflows, and delivering mission-critical solutions for retail, fintech, and government sectors.',
	education: [
		{
			institution: 'Universidad de Sonsonate',
			degree: 'Bachelor of Science in Computer Systems Engineering',
			location: 'Sonsonate, El Salvador',
			years: '2014 – 2021',
		},
	],
	experiences: [
		{
			company: 'Business Development Group, S.A.',
			lines: ['mobile', 'backend', 'ai'],
			role: 'Fullstack & Mobile Developer',
			period: 'May 2025 – Present',
			current: true,
			client: 'Walmart Centroamérica',
			featured: true,
			summary:
				'New features and ongoing support for the Walmart CA e-commerce mobile app across its multiple retail formats.',
			highlights: [
				'Lead the architectural design and development using native and multiplatform technologies for high-scale retail environments.',
				'Maintain and scale backend services built with Node.js (NestJS/Express) and Java (Spring Boot) to support regional operations.',
				'Use AI agents and CLIs (Gemini CLI, Claude Code, GitHub Copilot, OpenCode) to accelerate code generation, refactoring, and automated testing.',
			],
		},
		{
			company: 'NIU SA de CV (Niu App)',
			lines: ['mobile', 'backend'],
			role: 'Mobile & Backend Developer',
			period: 'Jan 2023 – May 2025',
			featured: true,
			summary:
				'Core features for the NIU fintech mobile app, enhancing financial services for users across the region.',
			highlights: [
				'Estimated and implemented complex functionality for iOS (Swift/UIKit/SwiftUI) and Android (Kotlin/Jetpack Compose).',
				'Designed cross-platform components with Flutter and KMP (Kotlin Multiplatform) to unify business logic.',
				'Integrated Spec-Driven Development (SDD) workflows to streamline development cycles and keep code quality high.',
			],
		},
		{
			company: 'Grupo GD SA de CV',
			lines: ['mobile', 'backend', 'web'],
			role: 'Fullstack Developer',
			period: 'Apr 2021 – Jun 2022',
			summary:
				'End-to-end apps in PHP (Laravel/CodeIgniter) and Java (Spring Boot), Angular and React frontends, GCP deployments, and iOS (Swift) workstreams.',
		},
		{
			company: 'Creativa Consultores SA de CV',
			lines: ['mobile', 'backend', 'web'],
			role: 'Fullstack Developer',
			period: 'May 2018 – Feb 2021',
			summary:
				'Enterprise systems for government and international clients in Java (Spring Boot) and C#, plus native and hybrid mobile apps and CI/CD.',
		},
		{
			company: 'Universidad de Sonsonate',
			lines: ['mobile'],
			role: 'Instructor',
			period: 'Jul 2019 – Dec 2020',
			summary: 'Taught Mobile Development, Compilers, and Operating Systems.',
		},
		{
			company: 'Sandoval y Guevara Inversiones',
			lines: ['backend', 'web'],
			role: 'Software Developer',
			period: 'Jan 2018 – May 2018',
			summary: 'Web applications in PHP (CodeIgniter) and JavaScript.',
		},
	],
	projects: [
		{
			name: 'GL.iNet Router Skill',
			summary:
				'Read-only router diagnostics for AI agents that support the Agent Skills standard: clients, WAN and DNS, WireGuard, and live per-client bandwidth.',
			stack: ['Python', 'SSH', 'Agent Skills'],
			href: 'https://github.com/kev95p/glinet-router-skill',
			lines: ['ai', 'backend'],
		},
		{
			name: 'Simple Hardware Monitor',
			summary:
				'A Flutter hardware monitor for a 1920×480 case display, reading live data from the Open Hardware Monitor web service.',
			stack: ['Flutter', 'Dart'],
			href: 'https://github.com/kev95p/simple-hardware-monitor',
			lines: ['mobile'],
		},
	],
	skillCategories: [
		{
			category: 'AI‑Assisted Development',
			line: 'ai',
			skills: [
				'Gemini CLI',
				'Claude Code',
				'GitHub Copilot',
				'OpenCode',
				'Spec-Driven Development (SDD)',
			],
		},
		{
			category: 'Mobile',
			line: 'mobile',
			skills: [
				'Swift (UIKit, SwiftUI)',
				'Dart (Flutter)',
				'Kotlin (Jetpack Compose, KMP)',
				'Android SDK',
			],
		},
		{
			category: 'Backend',
			line: 'backend',
			skills: [
				'Node.js (NestJS, Express)',
				'Java (Spring Boot, JSP)',
				'PHP (Laravel, CodeIgniter)',
				'C# (.NET)',
			],
		},
		{
			category: 'Frontend',
			line: 'web',
			skills: [
				'Angular',
				'React',
				'TypeScript',
				'jQuery',
				'HTML5',
				'CSS3 (Sass)',
			],
		},
		{
			category: 'Tools & Databases',
			skills: [
				'Docker',
				'Git',
				'CI/CD Pipelines',
				'SQL (PostgreSQL, MySQL)',
				'MongoDB',
			],
		},
		{
			category: 'Methodologies',
			skills: ['SOLID', 'Design Patterns', 'SCRUM', 'Clean Architecture'],
		},
	],
	certifications: [
		{ name: 'AI-Driven Software Engineering & Prompt Engineering' },
		{ name: 'Spring Boot & Java Enterprise' },
		{ name: 'NestJS & Node.js Backend Development' },
		{ name: 'PHP Web Development (Laravel/CodeIgniter)' },
		{ name: 'Clean Architecture & Android Architecture' },
		{ name: 'Docker & DevOps Fundamentals' },
	],
	socialLinks: [
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/kpleitez/',
			icon: 'linkedin',
		},
		{
			label: 'GitHub',
			href: 'https://github.com/kev95p',
			icon: 'github',
		},
	],
};

/*
 * Spanish copy. Only text changes per language; ids, links, dates' years,
 * line mappings and proper names come from the English record. Entries are
 * keyed by company or project name so reordering the source cannot misalign them.
 */
interface ExperienceText {
	role: string;
	period: string;
	summary: string;
	highlights?: string[];
}

const experiencesEs: Record<string, ExperienceText> = {
	'Business Development Group, S.A.': {
		role: 'Desarrollador Fullstack y Mobile',
		period: 'may 2025 – actualidad',
		summary:
			'Nuevas funcionalidades y soporte continuo para la app móvil de e-commerce de Walmart CA en sus distintos formatos de tienda.',
		highlights: [
			'Lidero el diseño arquitectónico y el desarrollo con tecnologías nativas y multiplataforma para entornos de retail a gran escala.',
			'Mantengo y escalo servicios backend en Node.js (NestJS/Express) y Java (Spring Boot) que sostienen las operaciones regionales.',
			'Uso agentes y CLIs de IA (Gemini CLI, Claude Code, GitHub Copilot, OpenCode) para acelerar la generación de código, el refactoring y las pruebas automatizadas.',
		],
	},
	'NIU SA de CV (Niu App)': {
		role: 'Desarrollador Mobile y Backend',
		period: 'ene 2023 – may 2025',
		summary:
			'Funcionalidades clave de la app móvil fintech de NIU, ampliando sus servicios financieros para usuarios de la región.',
		highlights: [
			'Estimé e implementé funcionalidades complejas para iOS (Swift/UIKit/SwiftUI) y Android (Kotlin/Jetpack Compose).',
			'Diseñé componentes multiplataforma con Flutter y KMP (Kotlin Multiplatform) para unificar la lógica de negocio.',
			'Integré flujos de Spec-Driven Development (SDD) para agilizar los ciclos de desarrollo y mantener alta la calidad del código.',
		],
	},
	'Grupo GD SA de CV': {
		role: 'Desarrollador Fullstack',
		period: 'abr 2021 – jun 2022',
		summary:
			'Aplicaciones completas en PHP (Laravel/CodeIgniter) y Java (Spring Boot), frontends en Angular y React, despliegues en GCP y desarrollo iOS (Swift).',
	},
	'Creativa Consultores SA de CV': {
		role: 'Desarrollador Fullstack',
		period: 'may 2018 – feb 2021',
		summary:
			'Sistemas empresariales para clientes gubernamentales e internacionales en Java (Spring Boot) y C#, además de apps móviles nativas e híbridas y CI/CD.',
	},
	'Universidad de Sonsonate': {
		role: 'Docente',
		period: 'jul 2019 – dic 2020',
		summary: 'Impartí Desarrollo Móvil, Compiladores y Sistemas Operativos.',
	},
	'Sandoval y Guevara Inversiones': {
		role: 'Desarrollador de Software',
		period: 'ene 2018 – may 2018',
		summary: 'Aplicaciones web en PHP (CodeIgniter) y JavaScript.',
	},
};

const projectsEs: Record<string, string> = {
	'GL.iNet Router Skill':
		'Diagnóstico de routers en modo solo lectura para agentes de IA compatibles con el estándar Agent Skills: clientes, WAN y DNS, WireGuard y ancho de banda por cliente en tiempo real.',
	'Simple Hardware Monitor':
		'Monitor de hardware en Flutter para una pantalla de 1920×480 dentro del gabinete, con datos en vivo del servicio web de Open Hardware Monitor.',
};

const skillCategoriesEs: Record<string, string> = {
	'AI‑Assisted Development': 'Desarrollo asistido por IA',
	Mobile: 'Móvil',
	Backend: 'Backend',
	Frontend: 'Frontend',
	'Tools & Databases': 'Herramientas y bases de datos',
	Methodologies: 'Metodologías',
};

const skillsEs: Record<string, string> = {
	'CI/CD Pipelines': 'Pipelines de CI/CD',
	'Design Patterns': 'Patrones de diseño',
};

const degreesEs: Record<string, string> = {
	'Bachelor of Science in Computer Systems Engineering': 'Ingeniería en Sistemas Computacionales',
};

const profileEs: Profile = {
	...profileEn,
	title: 'Desarrollador Fullstack',
	tagline:
		'Más de 7 años en Mobile (iOS, Android, Flutter), Backend (Node.js, Java, PHP) y desarrollo asistido por IA',
	languages: 'Español (nativo), inglés (intermedio)',
	availability: 'Disponible para empleo remoto a tiempo completo y proyectos freelance.',
	introduction:
		'Desarrollador fullstack con más de 7 años de experiencia creando aplicaciones móviles nativas y multiplataforma, servicios backend escalables y sistemas web empresariales. Especializado en iOS (SwiftUI/UIKit), Android (Jetpack Compose/Kotlin), Flutter, Node.js (NestJS/Express), Java (Spring Boot) y PHP (Laravel). Experiencia liderando decisiones de arquitectura, integrando flujos de desarrollo asistido por IA y entregando soluciones críticas para retail, fintech y gobierno.',
	education: profileEn.education.map((edu) => ({
		...edu,
		degree: degreesEs[edu.degree] ?? edu.degree,
	})),
	experiences: profileEn.experiences.map((exp) => ({
		...exp,
		...experiencesEs[exp.company],
	})),
	projects: profileEn.projects.map((project) => ({
		...project,
		summary: projectsEs[project.name] ?? project.summary,
	})),
	skillCategories: profileEn.skillCategories.map((category) => ({
		...category,
		category: skillCategoriesEs[category.category] ?? category.category,
		skills: category.skills.map((skill) => skillsEs[skill] ?? skill),
	})),
};

const profiles: Record<Lang, Profile> = { en: profileEn, es: profileEs };

export function getProfile(lang: Lang): Profile {
	return profiles[lang];
}
