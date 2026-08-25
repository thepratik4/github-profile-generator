export interface SkillDefinition {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'database' | 'devops' | 'ai_ml' | 'tools' | 'mobile' | 'cloud' | 'other';
  iconSlug: string; // for skillicons.dev or simpleicons
  badgeColor: string; // hex
  logoColor: string; // hex or white
  aliases?: string[];
}

export const SKILLS_CATALOG: SkillDefinition[] = [
  // Languages
  { name: 'TypeScript', category: 'languages', iconSlug: 'ts', badgeColor: '3178C6', logoColor: 'white', aliases: ['ts'] },
  { name: 'JavaScript', category: 'languages', iconSlug: 'js', badgeColor: 'F7DF1E', logoColor: 'black', aliases: ['js', 'es6', 'ecmascript'] },
  { name: 'Python', category: 'languages', iconSlug: 'py', badgeColor: '3776AB', logoColor: 'white', aliases: ['py', 'python3'] },
  { name: 'Rust', category: 'languages', iconSlug: 'rust', badgeColor: '000000', logoColor: 'white', aliases: ['rs'] },
  { name: 'Go', category: 'languages', iconSlug: 'go', badgeColor: '00ADD8', logoColor: 'white', aliases: ['golang'] },
  { name: 'C++', category: 'languages', iconSlug: 'cpp', badgeColor: '00599C', logoColor: 'white', aliases: ['cpp'] },
  { name: 'C', category: 'languages', iconSlug: 'c', badgeColor: 'A8B9CC', logoColor: 'black' },
  { name: 'C#', category: 'languages', iconSlug: 'cs', badgeColor: '239120', logoColor: 'white', aliases: ['csharp', 'dotnet'] },
  { name: 'Java', category: 'languages', iconSlug: 'java', badgeColor: 'ED8B00', logoColor: 'white' },
  { name: 'Kotlin', category: 'languages', iconSlug: 'kotlin', badgeColor: '7F52FF', logoColor: 'white' },
  { name: 'Swift', category: 'languages', iconSlug: 'swift', badgeColor: 'F05138', logoColor: 'white' },
  { name: 'PHP', category: 'languages', iconSlug: 'php', badgeColor: '777BB4', logoColor: 'white' },
  { name: 'Ruby', category: 'languages', iconSlug: 'ruby', badgeColor: 'CC342D', logoColor: 'white' },
  { name: 'Dart', category: 'languages', iconSlug: 'dart', badgeColor: '0175C2', logoColor: 'white' },
  { name: 'Lua', category: 'languages', iconSlug: 'lua', badgeColor: '2C2D72', logoColor: 'white' },
  { name: 'Elixir', category: 'languages', iconSlug: 'elixir', badgeColor: '4B275F', logoColor: 'white' },
  { name: 'Haskell', category: 'languages', iconSlug: 'haskell', badgeColor: '5D4F85', logoColor: 'white' },
  { name: 'Scala', category: 'languages', iconSlug: 'scala', badgeColor: 'DC322F', logoColor: 'white' },
  { name: 'R', category: 'languages', iconSlug: 'r', badgeColor: '276DC3', logoColor: 'white' },
  { name: 'SQL', category: 'languages', iconSlug: 'postgres', badgeColor: '4169E1', logoColor: 'white', aliases: ['mysql', 'database'] },
  { name: 'HTML5', category: 'languages', iconSlug: 'html', badgeColor: 'E34F26', logoColor: 'white' },
  { name: 'CSS3', category: 'languages', iconSlug: 'css', badgeColor: '1572B6', logoColor: 'white' },
  { name: 'Sass', category: 'languages', iconSlug: 'sass', badgeColor: 'CC6699', logoColor: 'white' },
  { name: 'Solidity', category: 'languages', iconSlug: 'solidity', badgeColor: '363636', logoColor: 'white' },

  // Frontend Frameworks
  { name: 'React', category: 'frontend', iconSlug: 'react', badgeColor: '61DAFB', logoColor: 'black', aliases: ['reactjs'] },
  { name: 'Next.js', category: 'frontend', iconSlug: 'nextjs', badgeColor: '000000', logoColor: 'white', aliases: ['next'] },
  { name: 'Vue.js', category: 'frontend', iconSlug: 'vue', badgeColor: '4FC08D', logoColor: 'white', aliases: ['vue', 'vuejs'] },
  { name: 'Nuxt.js', category: 'frontend', iconSlug: 'nuxtjs', badgeColor: '00DC82', logoColor: 'white', aliases: ['nuxt'] },
  { name: 'Svelte', category: 'frontend', iconSlug: 'svelte', badgeColor: 'FF3E00', logoColor: 'white' },
  { name: 'SvelteKit', category: 'frontend', iconSlug: 'svelte', badgeColor: 'FF3E00', logoColor: 'white' },
  { name: 'Astro', category: 'frontend', iconSlug: 'astro', badgeColor: 'BC52EE', logoColor: 'white' },
  { name: 'Angular', category: 'frontend', iconSlug: 'angular', badgeColor: 'DD0031', logoColor: 'white' },
  { name: 'Tailwind CSS', category: 'frontend', iconSlug: 'tailwind', badgeColor: '06B6D4', logoColor: 'white', aliases: ['tailwind', 'tailwindcss'] },
  { name: 'Redux', category: 'frontend', iconSlug: 'redux', badgeColor: '764ABC', logoColor: 'white', aliases: ['redux-toolkit'] },
  { name: 'Vite', category: 'frontend', iconSlug: 'vite', badgeColor: '646CFF', logoColor: 'white' },
  { name: 'Webpack', category: 'frontend', iconSlug: 'webpack', badgeColor: '8DD6F9', logoColor: 'black' },
  { name: 'Remix', category: 'frontend', iconSlug: 'remix', badgeColor: '000000', logoColor: 'white' },
  { name: 'SolidJS', category: 'frontend', iconSlug: 'solidjs', badgeColor: '2C4F7C', logoColor: 'white' },
  { name: 'Bootstrap', category: 'frontend', iconSlug: 'bootstrap', badgeColor: '7952B3', logoColor: 'white' },
  { name: 'Three.js', category: 'frontend', iconSlug: 'threejs', badgeColor: '000000', logoColor: 'white' },

  // Backend Frameworks & Runtimes
  { name: 'Node.js', category: 'backend', iconSlug: 'nodejs', badgeColor: '5FA04E', logoColor: 'white', aliases: ['node'] },
  { name: 'Express', category: 'backend', iconSlug: 'express', badgeColor: '000000', logoColor: 'white', aliases: ['expressjs'] },
  { name: 'FastAPI', category: 'backend', iconSlug: 'fastapi', badgeColor: '009688', logoColor: 'white' },
  { name: 'Django', category: 'backend', iconSlug: 'django', badgeColor: '092E20', logoColor: 'white' },
  { name: 'Flask', category: 'backend', iconSlug: 'flask', badgeColor: '000000', logoColor: 'white' },
  { name: 'NestJS', category: 'backend', iconSlug: 'nestjs', badgeColor: 'E0234E', logoColor: 'white' },
  { name: 'Spring Boot', category: 'backend', iconSlug: 'spring', badgeColor: '6DB33F', logoColor: 'white', aliases: ['spring'] },
  { name: 'Ruby on Rails', category: 'backend', iconSlug: 'rails', badgeColor: 'CC0000', logoColor: 'white', aliases: ['rails'] },
  { name: 'GraphQL', category: 'backend', iconSlug: 'graphql', badgeColor: 'E10098', logoColor: 'white' },
  { name: 'gRPC', category: 'backend', iconSlug: 'grpc', badgeColor: '244C5A', logoColor: 'white' },
  { name: 'Bun', category: 'backend', iconSlug: 'bun', badgeColor: '000000', logoColor: 'white' },
  { name: 'Deno', category: 'backend', iconSlug: 'deno', badgeColor: '000000', logoColor: 'white' },
  { name: 'Laravel', category: 'backend', iconSlug: 'laravel', badgeColor: 'FF2D20', logoColor: 'white' },
  { name: 'ASP.NET', category: 'backend', iconSlug: 'dotnet', badgeColor: '512BD4', logoColor: 'white' },

  // Databases
  { name: 'PostgreSQL', category: 'database', iconSlug: 'postgres', badgeColor: '4169E1', logoColor: 'white', aliases: ['postgres', 'pgsql'] },
  { name: 'MySQL', category: 'database', iconSlug: 'mysql', badgeColor: '4479A1', logoColor: 'white' },
  { name: 'MongoDB', category: 'database', iconSlug: 'mongodb', badgeColor: '47A248', logoColor: 'white', aliases: ['mongo'] },
  { name: 'Redis', category: 'database', iconSlug: 'redis', badgeColor: 'DC382D', logoColor: 'white' },
  { name: 'SQLite', category: 'database', iconSlug: 'sqlite', badgeColor: '003B57', logoColor: 'white' },
  { name: 'Supabase', category: 'database', iconSlug: 'supabase', badgeColor: '3ECF8E', logoColor: 'white' },
  { name: 'Prisma', category: 'database', iconSlug: 'prisma', badgeColor: '2D3748', logoColor: 'white' },
  { name: 'Drizzle ORM', category: 'database', iconSlug: 'drizzle', badgeColor: 'C5F74F', logoColor: 'black' },
  { name: 'Firebase', category: 'database', iconSlug: 'firebase', badgeColor: 'FFCA28', logoColor: 'black', aliases: ['firestore'] },
  { name: 'DynamoDB', category: 'database', iconSlug: 'dynamodb', badgeColor: '4053D6', logoColor: 'white' },
  { name: 'Cassandra', category: 'database', iconSlug: 'cassandra', badgeColor: '1287B1', logoColor: 'white' },
  { name: 'Neo4j', category: 'database', iconSlug: 'neo4j', badgeColor: '008CC1', logoColor: 'white' },
  { name: 'Elasticsearch', category: 'database', iconSlug: 'elasticsearch', badgeColor: '005571', logoColor: 'white' },

  // AI & ML
  { name: 'PyTorch', category: 'ai_ml', iconSlug: 'pytorch', badgeColor: 'EE4C2C', logoColor: 'white' },
  { name: 'TensorFlow', category: 'ai_ml', iconSlug: 'tensorflow', badgeColor: 'FF6F00', logoColor: 'white' },
  { name: 'OpenAI API', category: 'ai_ml', iconSlug: 'openai', badgeColor: '412991', logoColor: 'white' },
  { name: 'Gemini AI', category: 'ai_ml', iconSlug: 'gemini', badgeColor: '8E75FF', logoColor: 'white', aliases: ['google-gemini', 'gemini'] },
  { name: 'Hugging Face', category: 'ai_ml', iconSlug: 'huggingface', badgeColor: 'FFD21E', logoColor: 'black' },
  { name: 'LangChain', category: 'ai_ml', iconSlug: 'langchain', badgeColor: '1C3C3C', logoColor: 'white' },
  { name: 'Scikit-learn', category: 'ai_ml', iconSlug: 'sklearn', badgeColor: 'F7931E', logoColor: 'white' },
  { name: 'Pandas', category: 'ai_ml', iconSlug: 'pandas', badgeColor: '150458', logoColor: 'white' },
  { name: 'NumPy', category: 'ai_ml', iconSlug: 'numpy', badgeColor: '013243', logoColor: 'white' },
  { name: 'OpenCV', category: 'ai_ml', iconSlug: 'opencv', badgeColor: '5C3EE8', logoColor: 'white' },
  { name: 'Keras', category: 'ai_ml', iconSlug: 'keras', badgeColor: 'D00000', logoColor: 'white' },
  { name: 'Ollama', category: 'ai_ml', iconSlug: 'ollama', badgeColor: '000000', logoColor: 'white' },

  // DevOps & Cloud
  { name: 'Docker', category: 'devops', iconSlug: 'docker', badgeColor: '2496ED', logoColor: 'white' },
  { name: 'Kubernetes', category: 'devops', iconSlug: 'kubernetes', badgeColor: '326CE5', logoColor: 'white', aliases: ['k8s'] },
  { name: 'AWS', category: 'cloud', iconSlug: 'aws', badgeColor: '232F3E', logoColor: 'white', aliases: ['amazon-web-services'] },
  { name: 'Google Cloud', category: 'cloud', iconSlug: 'gcp', badgeColor: '4285F4', logoColor: 'white', aliases: ['gcp', 'google-cloud-platform'] },
  { name: 'Azure', category: 'cloud', iconSlug: 'azure', badgeColor: '0078D4', logoColor: 'white' },
  { name: 'Vercel', category: 'cloud', iconSlug: 'vercel', badgeColor: '000000', logoColor: 'white' },
  { name: 'Cloudflare', category: 'cloud', iconSlug: 'cloudflare', badgeColor: 'F38020', logoColor: 'white' },
  { name: 'GitHub Actions', category: 'devops', iconSlug: 'githubactions', badgeColor: '2088FF', logoColor: 'white', aliases: ['ci/cd'] },
  { name: 'GitLab CI', category: 'devops', iconSlug: 'gitlab', badgeColor: 'FC6D26', logoColor: 'white' },
  { name: 'Terraform', category: 'devops', iconSlug: 'terraform', badgeColor: '844FBA', logoColor: 'white' },
  { name: 'Ansible', category: 'devops', iconSlug: 'ansible', badgeColor: 'EE0000', logoColor: 'white' },
  { name: 'Nginx', category: 'devops', iconSlug: 'nginx', badgeColor: '009639', logoColor: 'white' },
  { name: 'Linux', category: 'devops', iconSlug: 'linux', badgeColor: 'FCC624', logoColor: 'black', aliases: ['ubuntu', 'debian'] },
  { name: 'Prometheus', category: 'devops', iconSlug: 'prometheus', badgeColor: 'E6522C', logoColor: 'white' },
  { name: 'Grafana', category: 'devops', iconSlug: 'grafana', badgeColor: 'F46800', logoColor: 'white' },

  // Mobile
  { name: 'React Native', category: 'mobile', iconSlug: 'react', badgeColor: '61DAFB', logoColor: 'black' },
  { name: 'Flutter', category: 'mobile', iconSlug: 'flutter', badgeColor: '02569B', logoColor: 'white' },
  { name: 'Expo', category: 'mobile', iconSlug: 'expo', badgeColor: '000020', logoColor: 'white' },
  { name: 'Android', category: 'mobile', iconSlug: 'android', badgeColor: '34A853', logoColor: 'white' },
  { name: 'iOS', category: 'mobile', iconSlug: 'apple', badgeColor: '000000', logoColor: 'white' },

  // Tools & Others
  { name: 'Git', category: 'tools', iconSlug: 'git', badgeColor: 'F05032', logoColor: 'white' },
  { name: 'GitHub', category: 'tools', iconSlug: 'github', badgeColor: '181717', logoColor: 'white' },
  { name: 'Postman', category: 'tools', iconSlug: 'postman', badgeColor: 'FF6C37', logoColor: 'white' },
  { name: 'Figma', category: 'tools', iconSlug: 'figma', badgeColor: 'F24E1E', logoColor: 'white' },
  { name: 'VS Code', category: 'tools', iconSlug: 'vscode', badgeColor: '007ACC', logoColor: 'white' },
  { name: 'Jest', category: 'tools', iconSlug: 'jest', badgeColor: 'C21325', logoColor: 'white' },
  { name: 'Cypress', category: 'tools', iconSlug: 'cypress', badgeColor: '69D3A7', logoColor: 'black' },
  { name: 'Playwright', category: 'tools', iconSlug: 'playwright', badgeColor: '2EAD33', logoColor: 'white' },
  { name: 'Kafka', category: 'tools', iconSlug: 'kafka', badgeColor: '231F20', logoColor: 'white' },
  { name: 'RabbitMQ', category: 'tools', iconSlug: 'rabbitmq', badgeColor: 'FF6600', logoColor: 'white' },
  { name: 'Neovim', category: 'tools', iconSlug: 'neovim', badgeColor: '57A143', logoColor: 'white', aliases: ['nvim', 'vim'] }
];

export function findSkillByNameOrAlias(query: string): SkillDefinition | undefined {
  const q = query.trim().toLowerCase();
  return SKILLS_CATALOG.find(
    s => s.name.toLowerCase() === q ||
         s.iconSlug.toLowerCase() === q ||
         s.aliases?.some(a => a.toLowerCase() === q)
  );
}

export function searchSkills(query: string, categoryFilter?: string): SkillDefinition[] {
  const q = query.trim().toLowerCase();
  return SKILLS_CATALOG.filter(skill => {
    const matchesCategory = !categoryFilter || categoryFilter === 'all' || skill.category === categoryFilter;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      skill.name.toLowerCase().includes(q) ||
      skill.iconSlug.toLowerCase().includes(q) ||
      skill.aliases?.some(a => a.toLowerCase().includes(q))
    );
  });
}
