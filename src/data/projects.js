import balloneImage from '../assets/ballone.png';
import flowinImage from '../assets/flowin.png';
import dnautosImage from '../assets/dnautos.jpeg';
import ajaImage from '../assets/aja.png';
import ecommerceImage from '../assets/ecommerce_api.jpg';
import laisImage from '../assets/laisgarrido.png';
import milheiroImage from '../assets/WhatsApp Image 2026-04-07 at 10.57.59.jpeg';
import petfinderImage from '../assets/petfinder.jpg';

export const featuredProjects = [
  {
    id: 'flowin',
    title: 'Flowin',
    category: 'Gestão & Colaboração',
    image: flowinImage,
    site: 'https://flowinhub.vercel.app/',
    repo: 'https://github.com/cauagarrido/Flowin',
    tags: ['Freelancer', 'Plataforma Web', '2026'],
    description: 'Plataforma de colaboração para equipes, com hubs de trabalho, Kanban, checklists, comunicados e mensagens privadas.',
  },
  {
    id: 'dnautos',
    title: 'DNAutos Vistorias',
    category: 'Automotivo & Consulta Veicular',
    image: dnautosImage,
    site: 'https://dnautosvistoria.vercel.app/',
    repo: 'https://github.com/cauagarrido/DNAutos',
    tags: ['Freelancer', 'Plataforma Web', '2026'],
    description: 'Plataforma de consulta veicular com referência de preços FIPE, consulta por placa e histórico de compras.',
  },
  {
    id: 'aja-lawspace',
    title: 'Aja Lawspace',
    category: 'Direito & Presença Digital',
    image: ajaImage,
    site: 'https://ajalawspace.vercel.app/',
    repo: 'https://github.com/cauagarrido/AjaLawSpace',
    tags: ['Freelancer', 'Site Institucional', '2026'],
    description: 'Site institucional para apresentar serviços jurídicos com uma experiência clara, responsiva e profissional.',
  },
];

export const projects = [...featuredProjects,
  {
    id: 'lais-garrido-arquitetura',
    title: 'Laís Garrido — Arquitetura',
    category: 'Arquitetura & Design de Interiores',
    image: laisImage,
    site: 'https://laisgarrido.vercel.app/',
    repo: 'https://github.com/cauagarrido/laisgarrido-arq',
    tags: ['Projeto Freelancer', 'React & TypeScript', 'Tailwind CSS', '2024 / 2025'],
    description:
      'Landing page de alto padrão e portfólio completo para escritório de arquitetura e design de interiores. Desenvolvido com React, TypeScript e Tailwind CSS, combinando estética minimalista de alto padrão, navegação fluida e apresentação imersiva de projetos.',
  },
  {
    id: 'manual-do-milheiro',
    title: 'Manual do Milheiro Iniciante',
    category: 'Landing Page & Conversão',
    image: milheiroImage,
    site: 'https://manualdomilheiro.vercel.app/',
    repo: 'https://github.com/cauagarrido/ManualDoMilheiro',
    tags: ['Projeto Freelancer', 'Landing Page', 'UI/UX & Design', '2025'],
    description:
      'Landing page estratégica e produto digital com foco em conversão e organização para acúmulo inteligente de milhas aéreas. Desenvolvido com experiência mobile-first, visual moderno e alta taxa de engajamento.',
  },
  {
    id: 'ballone',
    title: 'BallOne — Mesas de Sinuca & Lazer',
    category: 'E-Commerce & Catálogo Interativo',
    image: balloneImage,
    site: 'https://ballone.vercel.app/',
    repo: 'https://github.com/cauagarrido/BallOne',
    tags: ['Projeto Freelancer', 'Catálogo & E-commerce', 'Next.js & Tailwind', '2024 / 2025'],
    description:
      'Página de divulgação de produtos para a BallOne, desenvolvida para apresentar mesas de sinuca, pebolins e acessórios de lazer. O projeto valoriza o catálogo da loja, os produtos sob medida e o contato direto para orçamentos via WhatsApp em uma experiência responsiva.',
  },
  {
    id: 'ecommerce-api',
    title: 'API para Ecommerce',
    category: 'Backend & Arquitetura REST',
    image: ecommerceImage,
    repo: 'https://github.com/cauagarrido/ecommerce-flask',
    tags: ['Backend & REST API', 'Python & Flask', 'SQLite / PostgreSQL', '2025'],
    description:
      'API RESTful para gestão completa de e-commerce construída com Flask e Flask-SQLAlchemy. Permite autenticação, catálogo de produtos, manipulação de pedidos e banco de dados relacional com transações seguras e validação rigorosa.',
  },
  {
    id: 'petfinder',
    title: 'Plataforma PetFinder',
    category: 'Fullstack Web & Mobile',
    image: petfinderImage,
    repo: 'https://github.com/Dux4/PetFinder',
    tags: ['Trabalho Acadêmico (TCC)', 'React & Node.js', 'PostgreSQL', '2025'],
    description:
      'Sistema fullstack desenvolvido como TCC voltado à localização, resgate e adoção responsável de pets. Conta com interface rica em React, mapas interativos, perfis completos e arquitetura em banco de dados PostgreSQL.',
  },
];
