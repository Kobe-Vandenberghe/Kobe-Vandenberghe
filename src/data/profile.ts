export const profile = {
  name: 'Kobe Vandenberghe',
  role: 'Software Engineering student',
  location: 'Roeselare, Belgium',
  github: 'https://github.com/Kobe-Vandenberghe',
  linkedin: 'https://www.linkedin.com/in/kobe-vandenberghe/',
  introduction:
    'I’m interested in building software systems, from reliable .NET backends to AI agents that can use tools, follow instructions, and work with useful context.',
};

export const interests = [
  {
    number: '01',
    title: 'Backend & architecture',
    description: 'Building with .NET and ASP.NET Core. I enjoy thinking about how services, data, and responsibilities fit together.',
    tools: '.NET · ASP.NET Core · PostgreSQL',
  },
  {
    number: '02',
    title: 'DevOps & infrastructure',
    description: 'Taking software beyond the application: deployments, automation, and the systems that keep it running.',
    tools: 'Azure · Docker · GitHub Actions',
  },
  {
    number: '03',
    title: 'AI agents & agentic systems',
    description: 'Designing AI agents that use tools, follow reusable skills, and work with the right context. I’m interested in the runtimes and integrations that make agents useful and dependable.',
    tools: 'AI agents · MCP · Agent skills · Tool use',
  },
];

export const skills = [
  { title: 'Backend', items: ['C# / .NET', 'ASP.NET Core', 'Entity Framework Core', 'Clean Architecture', 'PostgreSQL / SQL'] },
  { title: 'Cloud & delivery', items: ['Azure / Container Apps', 'Docker', 'GitHub Actions', 'Terraform', 'Linux'] },
  { title: 'Agents & infrastructure', items: ['Model Context Protocol (MCP)', 'AI agent workflows', 'Agent tools & skills', 'Custom agent runtimes', 'RabbitMQ / MQTT'] },
];
