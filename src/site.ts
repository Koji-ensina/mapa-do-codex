// Fonte unica dos dados do site. Tudo que e provisorio fica aqui.
export const SITE = {
  name: 'Reforço de Matemática e Física', // provisorio, o dono ainda vai dar o nome
  lang: 'pt-BR',
  url: '', // dominio ainda nao existe. Sem ele, canonical e og:url nao sao emitidos
  version: '0.1.0',
  updated: '2026-11-27',
  whatsapp: '', // numero com pais e DDD, so digitos, por exemplo 5511999999999
  whatsappMessage: '', // mensagem inicial pronta, escrita pelo dono
  nav: [
    { href: '/', label: 'Início' },
    { href: '/duvidas/', label: 'Dúvidas comuns' },
    { href: '/blog/', label: 'Blog' },
    { href: '/pais/', label: 'Para os pais' },
  ],
};

export const MODOS = {
  salva: { titulo: 'Me salva!', linha: 'Minha prova tá chegando.' },
  ensina: { titulo: 'Me ensina!', linha: 'Eu quero saber de tudo.' },
} as const;

export const whatsappLink = () =>
  SITE.whatsapp
    ? `https://wa.me/${SITE.whatsapp}${SITE.whatsappMessage ? `?text=${encodeURIComponent(SITE.whatsappMessage)}` : ''}`
    : '';
