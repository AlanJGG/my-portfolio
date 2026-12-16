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
      { title: 'Also tried', body: 'A WhatsApp ordering bot prototype that collects client orders into a spreadsheet, so the shop stops taking orders by hand.' },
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
    links: [
      { label: 'Demo video', href: 'https://youtu.be/K49dN2X2htQ' },
      { label: 'Code', href: 'https://github.com/AlanJGG/fragments' },
    ],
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
      { title: 'What I did', body: 'Built new features with reusable components, connected REST APIs and sign-up flows, and fixed bugs to keep the app fast and stable. I also refactored part of the architecture to make it easier to maintain.' },
    ],
    links: [{ label: 'App Store', href: 'https://apps.apple.com/us/app/creamedic-cl%C3%ADnica-digital/id1668020867' }],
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
    ],
    links: [{ label: 'Live site', href: 'https://ema-eight.vercel.app/' }],
    todo: 'Check the site is still online.',
  },
];

export const experience = [
  { role: 'Recreation Leader', org: 'Seneca Athletics & Recreation', when: 'May 2026 – present', note: 'Plan and run Seneca’s recreation programs, helping students build their wellbeing and a good college experience.' },
  { role: 'Resident Advisor', org: 'Seneca Polytechnic Residence', when: 'Jan 2026 – present', note: 'Support a community of about 100 residents through night rounds and the events I plan each month.' },
  { role: 'Software Assistant', org: 'Brico Engineering, Torrance, USA', when: 'Apr 2025 – Jul 2025', note: 'Wrote Python scripts to sort and process 1,000+ engineering files for quotes.' },
  { role: 'Front End Developer', org: 'Soluciones en TI, Mexico City', when: 'Aug 2023 – Aug 2024', note: 'Built web and mobile features with React, React Native, Next.js, Redux and TypeScript, including the CREAMEDIC app.' },
];

// Certifications, kept apart from projects. Status 'earned' or 'in-progress'.
export const certifications: { name: string; issuer: string; status: 'earned' | 'in-progress'; when: string; href?: string }[] = [
  { name: 'IBM Full Stack Software Developer Professional Certificate', issuer: 'IBM, on Coursera · 15 courses', status: 'earned', when: 'March 2026', href: 'https://coursera.org/verify/professional-cert/I637QHBCVVEY' },
  { name: 'Google AI Essentials', issuer: 'Google, on Coursera · 5 courses', status: 'earned', when: 'April 2026', href: 'https://coursera.org/verify/specialization/FZMLKXV1IKII' },
  { name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', status: 'in-progress', when: 'Preparing, exam by end of February 2027' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'] },
  { group: 'Front end', items: ['React', 'React Native', 'Next.js', 'Redux', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js', 'Express', 'Flask', 'REST APIs'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'DynamoDB', 'S3'] },
  { group: 'Cloud & DevOps', items: ['AWS ECS Fargate', 'ECR', 'Cognito', 'Docker', 'GitHub Actions', 'Linux'] },
  { group: 'Testing', items: ['Jest', 'Supertest', 'Hurl'] },
];
