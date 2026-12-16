import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'] },
  { group: 'Front end', items: ['React', 'React Native', 'Next.js', 'Redux', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js', 'Express', 'Flask', 'REST APIs'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'DynamoDB', 'S3'] },
  { group: 'Cloud & DevOps', items: ['AWS ECS Fargate', 'ECR', 'Cognito', 'Docker', 'GitHub Actions', 'Linux'] },
  { group: 'Testing', items: ['Jest', 'Supertest', 'Hurl'] },
  { group: 'Spoken languages', items: ['Spanish (native)', 'English', 'French (basic)'] },
];
