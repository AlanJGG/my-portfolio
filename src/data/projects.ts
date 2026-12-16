// Every project on the system map. Statuses are set by hand: update them here.
export type Status = 'live' | 'deploying' | 'demo' | 'in-progress';

export interface Link { label: string; href: string }

export interface Hop { name: string; sub: string; note: string }
// A flow is a path through the system; a step with several hops runs them side by side.
export interface Flow { name: string; steps: (Hop | Hop[])[] }

export interface Project {
  slug: string;
  name: string;
  tag: string;
  status: Status;
  statusLabel: string;
  summary: string;
  facts: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  links: Link[];
  repo?: string; // owner/name on GitHub, for live commit activity
  snapshot?: { date: string; message: string; url: string }; // used when GitHub can't be reached
  flows?: Flow[];
  flowTodo?: string; // preview only
  todo?: string; // shown only in the preview, remove before publishing
}

export const statusStyle: Record<Status, { dot: string; text: string }> = {
  live: { dot: '#16a34a', text: '#0a6b3b' },
  deploying: { dot: '#d97706', text: '#8a4b00' },
  demo: { dot: '#0b5d63', text: '#0b5d63' },
  'in-progress': { dot: '#9aa5a4', text: '#4a4f57' },
};

export const projects: Project[] = [
  {
    slug: 'alteniaventa',
    name: 'AlteniaVenta',
    tag: 'POS · Electron',
    status: 'deploying',
    statusLabel: 'deploying',
    summary: 'Point of sale and admin dashboard for multi-branch tortilla shops, inspired by my family’s business.',
    facts: [
      { label: 'Built with', value: 'React, JavaScript, Electron, Express, SQLite' },
      { label: 'Runs as', value: 'A desktop POS per branch plus an admin dashboard' },
    ],
    sections: [
      { title: 'Problem', body: 'Small tortilla businesses track sales, cash and inventory by hand across several branches, which makes daily numbers slow and error-prone.' },
      { title: 'What I built', body: 'A desktop point-of-sale app for each branch and an admin dashboard to see sales and logistics across branches.' },
    ],
    links: [],
    flows: [
      {
        name: 'Trace a sale',
        steps: [
          { name: 'Branch POS', sub: 'Electron + React', note: 'The cashier rings up a sale at the branch, even without internet.' },
          { name: 'SQLite', sub: 'per branch', note: 'The sale is saved locally first, so the branch never stops selling.' },
          { name: 'Express API', sub: 'Node.js', note: 'Sales from every branch are collected in one place.' },
          { name: 'Admin dashboard', sub: 'React', note: 'The owner sees sales and logistics across branches.' },
        ],
      },
    ],
    flowTodo: 'Confirm how branches send their sales to the API, and fix this diagram if it works differently.',
    todo: 'Add real numbers, screenshots and a demo video once it is installed (Jan 4).',
  },
  {
    slug: 'fragments',
    name: 'Fragments',
    tag: 'AWS · ECS Fargate',
    status: 'demo',
    statusLabel: 'demo video',
    summary: 'Cloud-native REST microservice that stores text and image fragments and converts them on the fly through the Accept header.',
    facts: [
      { label: 'Built with', value: 'Node.js, Express 5, Amazon Cognito, S3, DynamoDB, sharp' },
      { label: 'Shipped by', value: 'GitHub Actions to Amazon ECR and ECS on Fargate' },
      { label: 'Tested by', value: 'Jest and Supertest with an 86% coverage minimum, plus Hurl' },
    ],
    sections: [
      { title: 'What it does', body: 'Users store text, Markdown, HTML, CSV, JSON, YAML and five image formats, then fetch them converted on the fly (for example, Markdown to HTML or PNG to WebP).' },
      { title: 'How it’s built', body: 'Node.js and Express 5 behind Amazon Cognito authentication, with data in Amazon S3 and DynamoDB and image conversion with sharp, packaged in a multi-stage Docker image.' },
      { title: 'Delivery', body: 'Every push runs linting, unit tests and Hurl integration tests in GitHub Actions, then builds the image, pushes it to Amazon ECR and deploys to ECS on Fargate.' },
      { title: 'Front end', body: 'fragments-ui, a web client to create, view, convert, edit and delete fragments.' },
    ],
    links: [{ label: 'Code', href: 'https://github.com/AlanJGG/fragments' }],
    repo: 'AlanJGG/fragments',
    snapshot: { date: '2026-12-15T06:52:09Z', message: '0.8.0', url: 'https://github.com/AlanJGG/fragments/commits' },
    flows: [
      {
        name: 'Trace a request',
        steps: [
          { name: 'fragments-ui', sub: 'React client', note: 'The user signs in and sends POST /v1/fragments with a Markdown file.' },
          { name: 'Amazon Cognito', sub: 'JWT', note: 'Cognito issues a token; the API verifies it with aws-jwt-verify before anything else runs.' },
          { name: 'Express 5 API', sub: 'ECS Fargate', note: 'The API checks the content type. On GET, it converts through the Accept header, with sharp for images.' },
          [
            { name: 'Amazon S3', sub: 'data', note: 'The fragment’s bytes are stored in S3.' },
            { name: 'DynamoDB', sub: 'metadata', note: 'Owner, type, size and dates are stored in DynamoDB.' },
          ],
        ],
      },
      {
        name: 'Trace a deploy',
        steps: [
          { name: 'GitHub Actions', sub: 'CI', note: 'Every push runs ESLint, Jest with an 86% coverage minimum and Hurl integration tests.' },
          { name: 'Docker', sub: 'multi-stage', note: 'A small multi-stage image is built on Node Alpine.' },
          { name: 'Amazon ECR', sub: 'registry', note: 'The image is pushed to Amazon ECR.' },
          { name: 'ECS Fargate', sub: 'runtime', note: 'ECS rolls out a new task with the new image.' },
        ],
      },
    ],
    todo: 'Add the demo video link. The AWS resources were shut down after the course.',
  },
  {
    slug: 'creamedic',
    name: 'CREAMEDIC',
    tag: 'React Native',
    status: 'live',
    statusLabel: 'on the App Store',
    summary: 'Mobile app that brings medical services into one place: lab tests, ambulances, online consultations and video calls with doctors.',
    facts: [
      { label: 'Built with', value: 'React Native, TypeScript, Redux' },
      { label: 'Where', value: 'Soluciones en TI, 2023' },
      { label: 'My role', value: 'Front-end developer' },
    ],
    sections: [
      { title: 'What it does', body: 'Patients schedule lab tests, request ambulances, book online consultations and join video calls with doctors.' },
      { title: 'What I did', body: 'Built new features, maintained the codebase and fixed bugs to keep the app fast and stable. I refactored part of the architecture to make the code easier to maintain.' },
      { title: 'Results', body: 'Cut load time by about 40% and raised user engagement by about 25% with the new features.' },
    ],
    links: [{ label: 'App Store', href: 'https://apps.apple.com/us/app/creamedic-cl%C3%ADnica-digital/id1668020867' }],
    todo: 'Keep the 40% and 25% only if you can explain how they were measured in an interview.',
  },
  {
    slug: 'ema',
    name: 'EMA',
    tag: 'Next.js',
    status: 'live',
    statusLabel: 'live',
    summary: 'Virtual assistant that recommends study materials to students at CECyT 9, Instituto Politécnico Nacional.',
    facts: [
      { label: 'Built with', value: 'React, Next.js, Node.js, Express, MySQL' },
      { label: 'When', value: '2022, school project at IPN' },
      { label: 'My role', value: 'Front end and its integration with the API' },
    ],
    sections: [
      { title: 'What I did', body: 'Built the interface students use and connected it to the back-end services so materials load and filter correctly.' },
      { title: 'Results', body: 'Students used the shared study resources about 20% more after launch.' },
    ],
    links: [{ label: 'Live site', href: 'https://ema-eight.vercel.app/' }],
    todo: 'Check the site is still online, and keep the 20% only if you can back it up.',
  },
  {
    slug: 'aws-developer',
    name: 'AWS Developer',
    tag: 'Certification',
    status: 'in-progress',
    statusLabel: 'studying',
    summary: 'Preparing for the AWS Certified Developer – Associate exam, building on the services I shipped Fragments with.',
    facts: [{ label: 'Target', value: 'End of February 2027' }],
    sections: [],
    links: [],
  },
];

export const experience = [
  { role: 'Front End Developer', org: 'Soluciones en TI, Mexico City', when: 'Aug 2023 – Aug 2024', note: 'Built web and mobile features with React, React Native, Next.js, Redux and TypeScript, including the CREAMEDIC app.' },
  { role: 'Freelance Developer', org: 'Independent, Mexico City', when: '2024 – present', note: 'Web apps for small businesses, including AlteniaVenta for my family’s tortilla shops.' },
  { role: 'Resident Advisor', org: 'Seneca Polytechnic', when: 'current', note: 'Support residents, run community events and handle conflicts and emergencies.' },
  { role: 'Team Leader, Member at Large', org: 'Seneca Athletics & Recreation', when: 'current', note: 'Lead a student staff team and coordinate recreation programs.' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Front end', items: ['React', 'React Native', 'Next.js', 'Redux', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js', 'Express', 'REST APIs'] },
  { group: 'Data', items: ['MySQL', 'MongoDB', 'SQLite', 'DynamoDB', 'S3'] },
  { group: 'Cloud & DevOps', items: ['AWS ECS Fargate', 'ECR', 'Cognito', 'Docker', 'GitHub Actions'] },
  { group: 'Testing', items: ['Jest', 'Supertest', 'Hurl'] },
];
