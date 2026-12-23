export { SITE, FEATURED_PROJECTS, ARCHIVE_EXTRA, SKILL_GROUPS } from './profile';
export type { FeaturedProjectData, SkillGroup } from './profile';

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  notes: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: 'May 2026 – Aug 2026',
    role: 'Data Science and Machine Learning with Gen AI, Intern',
    organization: 'GRRAS Solutions Pvt. Ltd., Jaipur',
    notes: [
      'Completed a four-month internship in Data Science and Machine Learning with Generative AI, awarded a Certificate of Internship with distinction.',
      'Completed the assigned project on time, with performance noted by the company as exceeding expectations.',
    ],
  },
  {
    period: 'Training',
    role: 'Ethical Hacking Training',
    organization: 'Internshala',
    notes: [
      'Completed the training program and was recognized as a Top Performer.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    period: 'Expected 2027',
    degree: 'Bachelor of Technology (B.Tech), Computer Science Engineering (AI & ML)',
    institution: 'Jodhpur Institute of Engineering and Technology, Jodhpur, Rajasthan',
  },
];

export const CERTIFICATIONS = [
  'Soft Skill Development, NPTEL (IIT Kharagpur), Jan–Mar 2025',
  'C Programming Certification, Infosys',
  'Hack-ito 2.0 Participation, GDSC JIET (Sep 2023)',
];
