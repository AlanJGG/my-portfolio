// Every service on the system map, in map order. Statuses are set by hand.
import type { Project } from '../types';

export const projects: Project[] = [
  {
    slug: 'alteniaventa',
    name: 'AlteniaVenta',
    tag: 'POS · Electron',
    status: 'deploying',
    statusLabel: 'deploying',
    summary: 'Point of sale and admin dashboard for small businesses with several branches.',
    facts: [
      { label: 'Built with', value: 'React, JavaScript, Electron, Express, SQLite' },
      { label: 'Runs as', value: 'A desktop POS per branch plus an admin dashboard' },
    ],
    sections: [
      { title: 'Problem', body: 'Small businesses with several branches track sales, cash and inventory by hand across several branches, which makes daily numbers slow and error-prone.' },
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
  },
];
