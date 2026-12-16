// Everything about me that appears in more than one place on the site.
export const site = {
  name: 'Alan Guzman',
  url: 'https://alanguzman.dev',
  title: 'Alan Guzman · Software developer',
  description:
    'Software Development student at Seneca Polytechnic building full-stack and cloud applications. Open to a Summer 2027 co-op.',
  email: 'alanjguzmangutierrez@gmail.com',
  // Set to '/resume.pdf' once the file is in public/.
  resumeUrl: null as string | null,
  social: {
    linkedin: 'https://www.linkedin.com/in/alan-joseph-g/',
    github: 'https://github.com/AlanJGG',
  },
  nav: [
    { href: '#map', label: 'System map' },
    { href: '#work', label: 'Work' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ],
};
