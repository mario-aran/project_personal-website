export const profile = {
  name: 'Mario Arancibia',
  links: {
    linkedin: 'https://linkedin.com/in/mario-aran',
    github: 'https://github.com/mario-aran',
    xing: 'https://www.xing.com/profile/Mario_Arancibia05997',
    superprof:
      'https://www.superprof.com.bo/conviertete-programador-analista-datos-junto-tech-lead-con-anos-experiencia.html',
  },
} as const;

export const sectionIds = [
  'profile',
  'skills',
  'experience',
  'education',
  'certifications',
  'languages',
  'contact',
] as const;

export const skillIds = [
  'typescript',
  'javascript',
  'python',
  'react',
  'reactNative',
  'nodejs',
  'apis',
  'microservices',
  'sql',
  'nosql',
  'etl',
  'aws',
  'docker',
  'cicd',
  'testAutomation',
  'agenticCoding',
  'sap',
  'excel',
] as const;

export const experience = [
  {
    id: 'freelance',
    start: '04/2024',
    end: null,
    company: 'Freelance | Remote',
  },
  {
    id: 'tcit',
    start: '08/2022',
    end: '03/2024',
    company: 'TCIT Cloud Solutions | Santiago de Chile',
  },
  {
    id: 'essilor',
    start: '01/2015',
    end: '07/2022',
    company: 'EssilorLuxottica | Santiago de Chile',
  },
] as const;

export const education = [
  {
    id: 'university',
    institution: 'Universidad Mayor | Santiago de Chile',
  },
  {
    id: 'highschool',
    institution: 'Deutsche Schule Sankt Thomas Morus | Santiago de Chile',
  },
] as const;

export const certifications = [
  {
    id: 'reactNative',
    name: 'React Native: The Practical Guide',
    issuer: 'Udemy',
  },
  {
    id: 'react',
    name: 'React: The Complete Guide (Hooks, React Router, Redux)',
    issuer: 'Udemy',
  },
  {
    id: 'sapB1',
    name: 'SAP Business One Academy',
    issuer: 'SEIDOR | Santiago de Chile',
  },
] as const;

export const languageIds = ['spanish', 'english', 'german'] as const;
