// ----------------------------------------------------------------------
import {Experience, Profile, Project} from "@/types";
import {experiences, profile, projects, skills} from "@/data";

export type ConfigValue = {
  profileName: string;
  profileDescription: string;
  profileImage: string;
  about: string;
  icon: string;
  noIndex: boolean;
  websiteUrl: string;
  resumeUrl: string;
  blogUrl: string;
  experience: Experience[]
  profile: Profile
  projects: Project[]
  skills: string[]
  twitter: {
    card: "summary" | "summary_large_image" | "player" | "app";
    creator: string;
  };
  assetsDir: string;
  posthog: { apiKey: string; apiHost: string };
};

// ----------------------------------------------------------------------

export const CONFIG: ConfigValue = {
  profileName: 'Hisham Ladha',
  profileDescription: "Software Developer at Electric Mind building enterprise AI products.",
  profileImage: '/profile-photo.jpeg',
  about: "Currently building enterprise AI products at Electric Mind. I'm drawn to the frontier of what technology can achieve and how I can leverage it to solve seemingly impossible challenges.",
  icon: '/web-avatar.svg',
  noIndex: false,
  websiteUrl: 'https://www.hishamladha.com',
  resumeUrl: './HishamLadhaResume.pdf',
  blogUrl: "https://hisham.bearblog.dev/",
  experience: experiences,
  profile: profile,
  projects: projects,
  skills: skills,
  twitter: {
    card: 'summary_large_image',
    creator: ''
  },
  assetsDir: process.env.NEXT_PUBLIC_ASSETS_DIR ?? "",
  /**
   * Posthog
   */
  posthog: {
    apiKey: process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "",
    apiHost: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "",
  },
};