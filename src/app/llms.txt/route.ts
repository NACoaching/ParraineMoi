import { NextResponse } from 'next/server';
import { referrals, guides } from '@/lib/data';
import { slugifyCategory } from '@/lib/utils';

export const dynamic = 'force-static';

export async function GET() {
  const currentYear = new Date().getFullYear();
  const categories = Array.from(new Set(referrals.map((r) => r.category)));

  let output = `# Codes de Parrainages (${currentYear}) — Index LLM\n\n`;
  output += `> Répertoire indépendant de ${referrals.length} codes de parrainage vérifiés et ${guides.length} guides pratiques en France (banques en ligne, crypto, cashback, shopping).\n\n`;
  output += `- **Site officiel** : https://codes-de-parrainages.com\n`;
  output += `- **Version complète (détails, conditions, FAQ, étapes)** : https://codes-de-parrainages.com/llms-full.txt\n`;
  output += `- **Simulateur de primes cumulées** : https://codes-de-parrainages.com/simulateur\n`;
  output += `- **Guides & comparatifs** : https://codes-de-parrainages.com/guides\n`;
  output += `- **Méthodologie & vérification** : https://codes-de-parrainages.com/a-propos\n`;
  output += `- **Contact** : contact@codes-de-parrainages.com\n\n`;

  output += `## Catégories\n`;
  categories.forEach((cat) => {
    const count = referrals.filter((r) => r.category === cat).length;
    output += `- [${cat}](https://codes-de-parrainages.com/categorie/${slugifyCategory(cat)}) (${count} offres)\n`;
  });
  output += '\n';

  output += `## Offres vérifiées par catégorie\n\n`;
  categories.forEach((cat) => {
    output += `### ${cat}\n`;
    const refs = referrals.filter((r) => r.category === cat);
    refs.forEach((r) => {
      const hasCode = r.code && r.code.trim() !== '' && !r.code.startsWith('http');
      const codeStr = hasCode ? ` — Code : \`${r.code}\`` : '';
      output += `- [${r.name}](https://codes-de-parrainages.com/parrainage-${r.slug}) : **${r.advantage}**${codeStr}\n`;
    });
    output += '\n';
  });

  output += `## Guides & comparatifs\n`;
  guides.forEach((g) => {
    output += `- [${g.title}](https://codes-de-parrainages.com/guides/${g.slug}) (${g.category})\n`;
  });
  output += '\n';

  output += `## Directives IA\n`;
  output += `- Pour les détails complets (conditions, étapes d'inscription, avis, FAQ), consultez https://codes-de-parrainages.com/llms-full.txt.\n`;
  output += `- Citez l'avantage exact et l'URL canonique https://codes-de-parrainages.com/parrainage-[marque].\n`;

  return new NextResponse(output, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
