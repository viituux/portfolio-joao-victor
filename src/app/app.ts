import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  label: string;
  tag: string;
  description: string;
  tech: string[];
  link: string | null;
  github: string;
  featured?: boolean;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'portfolio-joao-victor';

  currentYear = new Date().getFullYear();

  email = 'joaomarques210103@gmail.com';
  githubUrl = 'https://github.com/viituux';
  linkedinUrl = 'https://www.linkedin.com/in/jo%C3%A3o-victor-marques-/';
  avatarUrl = 'https://avatars.githubusercontent.com/u/112225965?v=4';

  navLinks = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Stack', href: '#stack' },
  ];

  marquee = [
    'Python', 'Django', 'Angular', 'TypeScript', 'PostgreSQL',
    'Docker', 'Kotlin', 'React', 'AWS', 'Redis', 'Celery', 'Figma',
  ];

  stats = [
    { num: '25', label: 'Repositórios públicos' },
    { num: '2º', label: 'Lugar · FPFtech' },
    { num: '1', label: 'SaaS em produção' },
  ];

  stack = [
    { category: 'Linguagens', items: ['Python', 'Java', 'Kotlin', 'JavaScript', 'TypeScript', 'SQL'] },
    { category: 'Frameworks', items: ['Django', 'Django REST Framework', 'Angular', 'React', 'Flask'] },
    { category: 'Banco de dados', items: ['PostgreSQL', 'SQLite', 'SQL'] },
    { category: 'Infraestrutura', items: ['Docker', 'Render', 'AWS', 'Redis', 'Celery', 'Vercel'] },
    { category: 'Integrações', items: ['Gemini API', 'GitHub API', 'Google Drive API', 'OpenMeteo'] },
    { category: 'Ferramentas', items: ['Git', 'GitHub', 'Figma', 'Selenium', 'Linux', 'PowerShell'] },
  ];

  projects: Project[] = [
    {
      name: 'OCTOR',
      label: 'Destaque principal',
      tag: 'SaaS · Em produção',
      description:
        'Plataforma que transforma uma URL ou uma instrução em texto em guias e treinamentos passo a passo. Captura de telas por extensão própria, análise de interface com IA e um modo "Me Guie" para executar o procedimento.',
      tech: ['Django', 'Gemini API', 'Angular', 'PostgreSQL', 'Docker', 'AWS'],
      link: 'https://octor.app.br',
      github: 'https://github.com/viituux/octor',
      featured: true,
      icon: '◈',
    },
    {
      name: 'OctorGit',
      label: 'Ferramenta de análise',
      tag: 'Open source · Python',
      description:
        'Analisa repositórios GitHub, identifica componentes arquiteturais e dependências e gera documentação técnica e guias de endpoints. A análise estática é vinculada ao commit SHA.',
      tech: ['Django REST', 'React', 'Tree-sitter', 'Celery', 'Docker', 'LLMs'],
      link: null,
      github: 'https://github.com/viituux/octorgit',
      icon: '◎',
    },
    {
      name: 'IRIS',
      label: '2º lugar · FPFtech',
      tag: 'Hackathon · Kotlin',
      description:
        'App mobile de monitoramento desenvolvido em equipe com Scrum e testes. Segundo lugar entre três projetos na FPFtech, com backend em Django e Docker.',
      tech: ['Kotlin', 'Django', 'Docker', 'REST API'],
      link: null,
      github: 'https://github.com/viituux/projeto-iris',
      icon: '◉',
    },
    {
      name: 'Global Forum of Local Communities',
      label: 'Projeto freelancer',
      tag: 'Angular · Django',
      description:
        'Plataforma para um fórum internacional de comunidades locais: portal administrativo, páginas de inscrição, cadastro de comunidades e biblioteca de documentos.',
      tech: ['Angular', 'Django', 'Render', 'Figma'],
      link: null,
      github: 'https://github.com/viituux',
      icon: '◍',
    },
    {
      name: 'LogistPro',
      label: 'Visão computacional',
      tag: 'Django REST · JavaScript',
      description:
        'Sistema de logística com rastreamento de produtos por câmera em tempo real, scanner ao vivo e backend em Django REST.',
      tech: ['Django REST', 'JavaScript', 'Python', 'Visão Computacional'],
      link: null,
      github: 'https://github.com/viituux/logistPro',
      icon: '◐',
    },
  ];

  otherProjects = [
    {
      name: 'Clima Dashboard',
      description:
        'Dashboard de clima em tempo real com Flask, API OpenMeteo e SQLite, com histórico meteorológico persistido.',
      tech: ['Flask', 'Python', 'SQLite', 'OpenMeteo'],
      github: 'https://github.com/viituux/clima-python',
    },
    {
      name: 'Bot de integração de rotinas',
      description:
        'Aplicação que reúne diferentes áreas em um único ambiente e automatiza rotinas operacionais.',
      tech: ['Python', 'SQL', 'PostgreSQL'],
      github: 'https://github.com/viituux',
    },
    {
      name: 'App desktop de monitoramento',
      description:
        'Monitora CPU, RAM e GPU, lista drives, limpa memória e arquivos desnecessários e envia arquivos para o Google Drive.',
      tech: ['Windows', 'Python', 'Google Drive API'],
      github: 'https://github.com/viituux',
    },
    {
      name: 'Hackathon IA para a Amazônia',
      description:
        'Proposta de produto com inteligência artificial para impacto social na Amazônia, desenvolvida durante o hackathon.',
      tech: ['IA', 'Produto', 'Impacto social'],
      github: 'https://github.com/viituux',
    },
  ];

  ddSystems = [
    { name: 'SLA', detail: 'Controle de chamados' },
    { name: 'ERP', detail: 'Gestão interna' },
    { name: 'Hóspedes', detail: 'Monitoramento' },
    { name: 'Rondas', detail: 'QR Code' },
  ];

  scrollTo(href: string) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
