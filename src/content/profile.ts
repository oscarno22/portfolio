import type { Profile } from './types'

export const profile: Profile = {
  name: 'Oscar Nolen',
  headline:
    'Software engineer who takes agentic AI from a business problem to production.',
  eyebrow: 'Agentic AI · Ally Financial · Charlotte, NC',
  focus: [
    'Agents in production',
    'Business needs to technical design',
    'Data integrity across systems',
  ],
  location: 'Charlotte, NC',
  email: 'oscarnolen@gmail.com',
  linkedin: 'https://www.linkedin.com/in/oscar-nolen-846269153',
  github: 'https://github.com/oscarno22',
  resumeUrl: '/resume.pdf',
  about: [
    "I'm a software engineer on Ally Financial's agentic AI team, where I've worked since January 2025. Most of what I build is used by people on the business side: I'm the lead engineer and production owner of the Decedent servicing platform, which an operations team uses to work claims and which is projected to save ~$1M a year. I built the MCP Gateway for our business-facing agent platform, and I lead an event-driven fraud recommendation engine that is still in development.",
    'The work I like starts with a team describing what slows them down and ends with a system I own in production. In between is turning that need into a technical design, keeping data correct across systems (a claim that has to stay current against Salesforce, an order book that has to match the exchange), and putting agents where they actually remove work. I also own the path to production: Terraform, CI/CD, load testing, UAT, monitoring, and the GenAI model approval process.',
    'I studied Computer Science and Mathematics at Duke and finished an MS in Computer Science at UNC Charlotte in December 2025, with research on memorization in variational autoencoders. I worked service jobs through school, and I care about enriching STEM in underrepresented communities.',
  ],
  facts: [
    { label: 'Role', value: 'Software Engineer – Agentic AI, Ally Financial' },
    { label: 'Since', value: 'January 2025' },
    { label: 'Based in', value: 'Charlotte, NC' },
    { label: 'Education', value: 'Duke BS CS + Math · UNC Charlotte MS CS' },
    { label: 'Focus', value: 'Agents in production, business-facing delivery, data integrity' },
  ],
  sections: {
    about: { title: 'About' },
    experience: {
      title: 'Experience',
      lede: 'Production ownership of agentic systems at a bank, after three summers at AWS.',
    },
    work: {
      title: 'Featured work',
      lede:
        'Three systems I lead at Ally, plus three personal builds. Work projects are described, not linked.',
    },
    more: {
      title: 'More projects',
      lede: 'Smaller builds, each one something I wanted to understand by writing it myself.',
    },
    skills: { title: 'Skills' },
    research: { title: 'Research' },
    contact: {
      title: 'Contact',
      lede:
        "I'm interested in forward deployed and agentic AI engineering roles: building alongside the people who will use the system, then running it in production. Email is the fastest way to reach me.",
    },
  },
}
