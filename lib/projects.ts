import type { TechName } from "./tech-icons"
import type { translations } from "./translations"

export const GITHUB_USER = "namelesman"

type TranslationKey = keyof typeof translations["en"]

export type Project = {
  id: string
  // Chaves em lib/translations.ts
  name: TranslationKey
  tag: TranslationKey
  desc: TranslationKey
  curiosity: TranslationKey
  // Sem repoName: código privado (projeto de cliente)
  repoName?: string
  // Dono do repositório quando não é o GITHUB_USER (ex.: projeto de equipe)
  repoOwner?: string
  // Front-end em repositório separado: repoName passa a ser o do back-end
  frontRepoName?: string
  icon: string
  demo?: string
  tech: TechName[]
}

export const PROJECTS: Project[] = [
  {
    id: "grandiesel",
    name: "grandieselName",
    tag: "grandieselTag",
    desc: "grandieselDesc",
    curiosity: "grandieselCuriosity",
    icon: "🚚",
    demo: "https://grandieselbr.netlify.app",
    tech: ["Next", "TypeScript", "React", "Tailwind", "PostgreSQL", "Neon", "Prisma", "Node", "Three.js", "Blender", "Playwright", "GitHub Actions"],
  },
  {
    id: "zeroclick",
    name: "zeroclickName",
    tag: "zeroclickTag",
    desc: "zeroclickDesc",
    curiosity: "zeroclickCuriosity",
    repoOwner: "jvictorgp19-rgb",
    repoName: "hacka-back",
    frontRepoName: "hacka-front",
    icon: "🥈",
    tech: ["Python", "FastAPI", "PostgreSQL", "Neon", "REST API", "GitHub Actions", "Next", "TypeScript"],
  },
  {
    id: "lunar",
    name: "lunarName",
    tag: "lunarTag",
    desc: "lunarDesc",
    curiosity: "lunarCuriosity",
    repoName: "Lunar_Expedition",
    icon: "🌙",
    demo: "https://lunar-expedition.vercel.app",
    tech: ["Next", "TypeScript", "React", "Tailwind", "Three.js"],
  },
  {
    id: "usebro",
    name: "usebroName",
    tag: "usebroTag",
    desc: "usebroDesc",
    curiosity: "usebroCuriosity",
    icon: "👕",
    demo: "https://usebro-menswear.vercel.app",
    tech: ["Next", "TypeScript", "React", "Tailwind", "PostgreSQL", "Neon", "Prisma"],
  },
  {
    id: "glaydstone",
    name: "glaydstoneName",
    tag: "glaydstoneTag",
    desc: "glaydstoneDesc",
    curiosity: "glaydstoneCuriosity",
    repoName: "glaydstone-landing-page",
    icon: "⚖️",
    demo: "https://www.gdadvocacias.com.br",
    tech: ["Next", "TypeScript", "React", "Tailwind"],
  },
  {
    id: "vagasia",
    name: "vagasiaName",
    tag: "vagasiaTag",
    desc: "vagasiaDesc",
    curiosity: "vagasiaCuriosity",
    repoName: "VagasIA",
    icon: "🤖",
    tech: ["Python"],
  },
  {
    id: "linkedin",
    name: "linkedinName",
    tag: "linkedinTag",
    desc: "linkedinDesc",
    curiosity: "linkedinCuriosity",
    repoName: "linkedin-manager",
    icon: "💼",
    tech: ["Next", "TypeScript", "React", "Tailwind", "PostgreSQL", "Neon", "Prisma", "OAuth 2.0", "OIDC", "GitHub Actions"],
  },
  {
    id: "jarvis",
    name: "jarvisName",
    tag: "jarvisTag",
    desc: "jarvisDesc",
    curiosity: "jarvisCuriosity",
    repoName: "J.A.R.V.I.S-Frontend",
    icon: "🧠",
    tech: ["Python", "Next", "TypeScript"],
  },
  {
    id: "maparecife",
    name: "mapaRecifeName",
    tag: "mapaRecifeTag",
    desc: "mapaRecifeDesc",
    curiosity: "mapaRecifeCuriosity",
    repoName: "MapaRecifeApp",
    icon: "🗺️",
    tech: ["Python"],
  },
  {
    id: "gta",
    name: "gtaName",
    tag: "gtaTag",
    desc: "gtaDesc",
    curiosity: "gtaCuriosity",
    repoName: "GTA-I-HTML-SCSS-JS",
    icon: "🚗",
    demo: "https://gtacss3d.netlify.app/",
    tech: ["JS"],
  },
  {
    id: "alunobd",
    name: "alunobdName",
    tag: "alunobdTag",
    desc: "alunobdDesc",
    curiosity: "alunobdCuriosity",
    repoName: "alunobd",
    icon: "🗄️",
    tech: ["Java", "PostgreSQL"],
  },
  {
    id: "pacman",
    name: "pacmanName",
    tag: "pacmanTag",
    desc: "pacmanDesc",
    curiosity: "pacmanCuriosity",
    repoName: "Pacman-Game",
    icon: "👻",
    tech: ["JS"],
  },
]

/** "dono/repositório" do repositório principal, de onde vem o README. */
export function repoPath(project: Project) {
  return project.repoName ? `${project.repoOwner ?? GITHUB_USER}/${project.repoName}` : null
}

/** Links do código: um por repositório, ou lista vazia se o código é privado. */
export function repoLinks(project: Project): { label: TranslationKey; url: string }[] {
  const main = repoPath(project)
  if (!main) return []
  if (!project.frontRepoName) return [{ label: "sourceCode", url: `https://github.com/${main}` }]
  return [
    { label: "backendCode", url: `https://github.com/${main}` },
    { label: "frontendCode", url: `https://github.com/${project.repoOwner ?? GITHUB_USER}/${project.frontRepoName}` },
  ]
}

/** Nome usado no comando "open" do terminal. Com dois repositórios, vale o id do projeto. */
export const projectSlug = (project: Project) => (project.frontRepoName ? project.id : project.repoName ?? project.id)
