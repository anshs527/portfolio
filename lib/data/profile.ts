export const profile = {
  name: 'Ansh Shah',
  currentTitle: 'Math & Computer Science @ UIUC',
  currentOrg: 'University of Illinois Urbana-Champaign',
  heroTagline:
    'I like building software, learning how things work, and making things that are useful.',
  bio: [
    "I'm a Math and Computer Science student at UIUC. I enjoy working on projects that mix careful engineering with a bit of experimentation.",
    "Lately, I've been building systems software, working on applied ML, and making small web projects. Outside of that, I like cooking, reading, and getting outside when I can.",
  ],
  whatIDo: [
    'Systems and backend projects',
    'Applied machine learning',
    'Full-stack applications',
    'Data and research',
  ],
  techTags: ['C++', 'Python', 'TypeScript', 'PyTorch', 'Linux', 'Aeron', 'PostgreSQL'],
  contact: {
    email: 'anshks2@illinois.edu',
    phone: '708-843-1130',
    linkedinHandle: 'anshs527',
    linkedinUrl: 'https://linkedin.com/in/anshs527',
    githubHandle: 'anshs527',
    githubUrl: 'https://github.com/anshs527',
    instagramHandle: 'ansh.s527',
    instagramUrl: 'https://instagram.com/ansh.s527',
  },
};

export const socials = [
  { label: 'GitHub', handle: `@${profile.contact.githubHandle}`, url: profile.contact.githubUrl },
  { label: 'LinkedIn', handle: `/in/${profile.contact.linkedinHandle}`, url: profile.contact.linkedinUrl },
  { label: 'Instagram', handle: `@${profile.contact.instagramHandle}`, url: profile.contact.instagramUrl },
  { label: 'Email', handle: profile.contact.email, url: `mailto:${profile.contact.email}` },
];
