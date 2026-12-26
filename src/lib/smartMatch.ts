import { Property, ClientProfile, SmartMatchResult } from '../types';

/**
 * Intelligent Client-Centric Matching Engine — Lucas Sarmento | Corretor de Imóveis
 * Tailored for Imperatriz - MA real estate: EcoPark 3, Três Poderes, Parque das Mansões,
 * Jardim Tropical, gated houses, furnished apartments, rentals, and property management.
 */
export function calculateSmartMatches(
  properties: Property[],
  profile: ClientProfile
): {
  results: SmartMatchResult[];
  personalizedSummary: string;
} {
  const published = properties.filter((p) => p.published);
  if (published.length === 0) {
    return {
      results: [],
      personalizedSummary: 'Nenhum imóvel disponível no momento.',
    };
  }

  const query = (profile.freeTextQuery || '').toLowerCase().trim();
  const normalizedQuery = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const wantsCondo =
    normalizedQuery.includes('condominio') ||
    normalizedQuery.includes('ecopark') ||
    normalizedQuery.includes('seguranca') ||
    normalizedQuery.includes('fechado');

  const wantsFurnished =
    normalizedQuery.includes('mobiliado') ||
    normalizedQuery.includes('porteira') ||
    normalizedQuery.includes('tres poderes') ||
    normalizedQuery.includes('3 poderes') ||
    normalizedQuery.includes('pronto');

  const wantsBigHouse =
    normalizedQuery.includes('casa') ||
    normalizedQuery.includes('familia') ||
    normalizedQuery.includes('grande') ||
    normalizedQuery.includes('mansoes') ||
    normalizedQuery.includes('quintal') ||
    normalizedQuery.includes('permuta') ||
    normalizedQuery.includes('carro') ||
    normalizedQuery.includes('lote');

  const wantsRent =
    normalizedQuery.includes('aluguel') ||
    normalizedQuery.includes('alugar') ||
    normalizedQuery.includes('locacao') ||
    normalizedQuery.includes('river side') ||
    profile.negotiationType === 'aluguel';

  const isFamily =
    profile.lifeStage === 'familia' ||
    profile.peopleCount === 'familia' ||
    profile.peopleCount === '5+' ||
    normalizedQuery.includes('filho') ||
    normalizedQuery.includes('suite') ||
    normalizedQuery.includes('suites');

  const isCoupleOrSolo =
    profile.peopleCount === '1-2' ||
    profile.lifeStage === 'casal' ||
    profile.lifeStage === 'estudante' ||
    profile.lifeStage === 'jovem_profissional';

  const scoredList = published.map((p) => {
    let score = 72;
    const reasons: string[] = [];
    const highlights: string[] = [];

    const searchableText = `${p.title} ${p.description} ${p.propertyType} ${p.features.join(' ')} ${p.neighborhood} ${p.city} ${p.address || ''}`.toLowerCase();
    const normalizedSearchable = searchableText.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (normalizedQuery) {
      const words = normalizedQuery.split(/\s+/).filter((w) => w.length > 2);
      let matchCount = 0;
      for (const word of words) {
        if (normalizedSearchable.includes(word)) {
          matchCount++;
          score += 6;
        }
      }
      if (matchCount > 0) {
        reasons.push('alinhado diretamente ao que você descreveu');
      }
    }

    if (wantsCondo && (normalizedSearchable.includes('condominio') || normalizedSearchable.includes('ecopark') || normalizedSearchable.includes('seguranca'))) {
      score += 22;
      highlights.push('Segurança 24h em condomínio fechado');
      reasons.push('tranquilidade e proteção em condomínio fechado');
    }

    if (wantsFurnished && (normalizedSearchable.includes('mobiliado') || normalizedSearchable.includes('porteira') || normalizedSearchable.includes('tres poderes'))) {
      score += 22;
      highlights.push('Mobiliado (porteira fechada) no Três Poderes');
      reasons.push('pronto para morar com excelente localização');
    }

    if (wantsBigHouse && p.propertyType === 'casa') {
      score += 20;
      highlights.push(`Casa ampla com ${p.bedrooms || 3} quartos em ${p.neighborhood}`);
      reasons.push('espaço ideal para toda a família');
    }

    if (wantsRent && p.negotiationType === 'aluguel') {
      score += 25;
      highlights.push('Disponível para locação com gestão transparente');
    }

    if (isFamily && (p.bedrooms >= 3 || p.suites >= 2 || p.propertyType === 'casa')) {
      score += 16;
      highlights.push(`Conforto com ${p.bedrooms} quartos (${p.suites} suítes)`);
      reasons.push('planta espaçosa pensada para família');
    }

    if (isCoupleOrSolo && p.area <= 110) {
      score += 16;
      highlights.push('Planta prática e fácil de manter em Imperatriz');
    }

    if (profile.maxBudget && profile.maxBudget > 0) {
      if (p.price <= profile.maxBudget) score += 10;
      else if (p.price <= profile.maxBudget * 1.15) score += 3;
      else score -= 14;
    }

    if (profile.preferredRegion && profile.preferredRegion.trim()) {
      const reg = profile.preferredRegion.toLowerCase().trim();
      if (p.neighborhood.toLowerCase().includes(reg) || p.city.toLowerCase().includes(reg)) {
        score += 20;
        highlights.push(`Localizado em ${p.neighborhood}, ${p.city}`);
      }
    }

    if (profile.negotiationType && profile.negotiationType !== 'todos') {
      if (p.negotiationType === profile.negotiationType) score += 10;
      else score -= 18;
    }

    const finalScore = Math.min(99, Math.max(58, Math.round(score)));

    let matchReason = '';
    if (reasons.length > 0) {
      matchReason = reasons.slice(0, 2).join(' e ') + '.';
    } else if (p.neighborhood.toLowerCase().includes('ecopark')) {
      matchReason = 'Casa espaçosa com segurança 24h no Condomínio EcoPark 3 em Imperatriz - MA.';
    } else if (p.neighborhood.toLowerCase().includes('poderes')) {
      matchReason = 'Apartamento mobiliado no bairro Três Poderes, pronto para morar ou investir.';
    } else {
      matchReason = `Imóvel selecionado em ${p.neighborhood}, ${p.city}, com atendimento de Lucas Sarmento (CRECI-MA 8.354).`;
    }

    let badgeLabel = 'Compatível';
    if (finalScore >= 94) badgeLabel = `${finalScore}% Alta aderência`;
    else if (finalScore >= 85) badgeLabel = `${finalScore}% Recomendado`;
    else badgeLabel = `${finalScore}% Aderente`;

    return {
      property: p,
      score: finalScore,
      matchReason,
      badgeLabel,
      keyHighlights: highlights.slice(0, 3),
    };
  });

  scoredList.sort((a, b) => b.score - a.score);

  let summary = 'Imóveis selecionados por Lucas Sarmento em Imperatriz - MA.';
  if (wantsCondo) {
    summary = 'Priorizamos casas em condomínio fechado com segurança 24h em Imperatriz.';
  } else if (wantsFurnished) {
    summary = 'Destacamos apartamentos mobiliados e prontos para morar no Três Poderes.';
  } else if (wantsBigHouse) {
    summary = 'Selecionamos casas amplas e versáteis ideais para famílias em Imperatriz.';
  } else if (query) {
    summary = `Resultados ordenados por afinidade para "${profile.freeTextQuery}".`;
  }

  return {
    results: scoredList,
    personalizedSummary: summary,
  };
}

export async function fetchAiSmartMatch(
  query: string,
  profile: ClientProfile,
  properties: Property[]
): Promise<{
  personalizedSummary: string;
  scoredPropertyIds: { id: string; score: number; customReason: string }[];
} | null> {
  try {
    const res = await fetch('/api/smart-match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, profile, properties }),
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('AI smart-match endpoint unreachable, using client heuristic engine:', err);
    return null;
  }
}
