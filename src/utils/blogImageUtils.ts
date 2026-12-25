import React from 'react';

/**
 * Mapeamento canônico de imagens temáticas locais em alta definição para cada categoria oracular.
 * Garante que NENHUM post fique sem imagem, mesmo offline ou em caso de falha de rede/CDNs externas.
 */
export const BLOG_CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  tarot: '/blog/portal-do-tarot-2026.jpg',
  cigano: '/blog/significado-das-cartas-do-baralho-cigano.jpg',
  mesaradionica: '/blog/mesa-radionica-quantica.jpg',
  saocipriano: '/blog/cartas-de-sao-cipriano-significado.jpg',
  buzios: '/blog/jogo-de-buzios-online-sagrado.jpg',
  astrologia: '/blog/mapa-astral-e-transitos-2026.jpg',
  limpeza: '/blog/limpeza-espiritual-e-blindagem-aurica.jpg',
  runas: '/blog/significado-das-runas.jpg',
  numerologia: '/blog/numerologia-do-nome-como-calcular.jpg',
  default: '/blog/quem-foi-sao-cipriano.jpg',
};

const NOMES_DAS_CATEGORIAS: Record<string, string> = {
  tarot: 'Tarot', cigano: 'Baralho Cigano', mesaradionica: 'Mesa Radiônica', saocipriano: 'São Cipriano',
  buzios: 'Búzios', astrologia: 'Astrologia', limpeza: 'Limpeza Espiritual', runas: 'Runas', numerologia: 'Numerologia',
};

export function nomeDaCategoria(categoria?: string): string {
  return NOMES_DAS_CATEGORIAS[normalizeBlogCategory(categoria)] || 'Espiritualidade';
}

/**
 * Normaliza e sanitiza a categoria oracular para busca da imagem adequada.
 */
export function normalizeBlogCategory(category?: string): string {
  if (!category) return 'default';
  const clean = category
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (clean.includes('cipriano') || clean.includes('feiticeiro') || clean.includes('bruxo')) return 'saocipriano';
  if (clean.includes('tarot')) return 'tarot';
  if (clean.includes('cigano') || clean.includes('lenormand')) return 'cigano';
  if (clean.includes('radionica') || clean.includes('radiestesia') || clean.includes('pendulo')) return 'mesaradionica';
  if (clean.includes('buzio') || clean.includes('ifa') || clean.includes('orixa')) return 'buzios';
  if (clean.includes('astro') || clean.includes('signo') || clean.includes('planeta')) return 'astrologia';
  if (clean.includes('limpeza') || clean.includes('banho') || clean.includes('protecao')) return 'limpeza';
  if (clean.includes('runa')) return 'runas';
  if (clean.includes('anjo') || clean.includes('cabala')) return 'anjos';
  if (clean.includes('numero')) return 'numerologia';
  return 'default';
}

/**
 * Retorna uma URL de imagem 100% segura e garantida para o artigo.
 * Se a imagem original não existir ou for vazia, retorna a arte vetorial temática correspondente.
 */
export function getSafeBlogImage(coverImage?: string | null, category?: string): string {
  if (coverImage && typeof coverImage === 'string' && coverImage.trim().length > 4) {
    return coverImage.trim();
  }
  const key = normalizeBlogCategory(category);
  return BLOG_CATEGORY_FALLBACK_IMAGES[key] || BLOG_CATEGORY_FALLBACK_IMAGES.default;
}

/**
 * Manipulador de evento de erro para tags <img>.
 * Se a imagem falhar ao carregar (Unsplash offline, link quebrado, etc.),
 * substitui imediatamente pelo SVG local de altíssima definição sem loops.
 */
export function handleBlogImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  category?: string
): void {
  const target = event.currentTarget;
  if (target.dataset.fallbackApplied === 'true') {
    // Se o próprio fallback falhar (caso extremo), usa o default espiritual
    if (target.src !== BLOG_CATEGORY_FALLBACK_IMAGES.default) {
      target.src = BLOG_CATEGORY_FALLBACK_IMAGES.default;
    }
    return;
  }
  target.dataset.fallbackApplied = 'true';
  const key = normalizeBlogCategory(category);
  target.src = BLOG_CATEGORY_FALLBACK_IMAGES[key] || BLOG_CATEGORY_FALLBACK_IMAGES.default;
}
