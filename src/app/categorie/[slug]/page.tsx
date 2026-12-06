import { ReferralGrid } from "@/components/ReferralGrid";
import { referrals, guides } from "@/lib/data";
import { Referral } from "@/components/ReferralCard";
import { slugifyCategory } from "@/lib/utils";
import { ChevronRight, Home, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
    const categories = Array.from(new Set(referrals.map(r => r.category)));
    return categories.map((category) => ({
        slug: slugifyCategory(category),
    }));
}

const categorySeoContent: Record<string, { intro: string, subtitle: string }> = {
    "Banque & Finance": {
        intro: "Les banques en ligne et néobanques mènent une guerre féroce pour attirer de nouveaux clients professionnels comme particuliers. Pour se démarquer, des établissements comme Fortuneo, Boursorama ou Revolut proposent d'importantes primes d'ouverture de compte crédités directement sur votre nouveau solde.",
        subtitle: "L'avantage de la finance numérique"
    },
    "Crypto": {
        intro: "Les plateformes d'échange de cryptomonnaies (exchanges) et les courtiers (brokers) offrent des bonus d'inscription très attractifs. Souvent versés en Bitcoin ou en stablecoins lors de votre premier dépôt qualifiant, ces bonus en cashback ou crédits offerts sont un excellent tremplin pour lisser vos frais de trading initiaux.",
        subtitle: "Boostez votre portefeuille crypto"
    },
    "Cashback": {
        intro: "Le cashback est le moyen le plus simple de récupérer de l'argent réel sur chacun de vos achats en ligne ou en magasin. En activant des applications leaders comme iGraal, Poulpeo, eBuyClub ou Joko avec un code parrain, vous touchez une prime de bienvenue immédiate dès votre inscription.",
        subtitle: "Remboursements en cash sur vos achats"
    },
    "Shopping & Mode": {
        intro: "Mode de seconde main, ventes aux enchères en live et bons plans e-commerce : profitez de nos codes de parrainage exclusifs pour débloquer des bons d'achat et crédits immédiats sur Vinted, Whatnot, Voggt ou AliExpress.",
        subtitle: "Bons plans mode & e-commerce"
    },
    "Maison & Mobilité": {
        intro: "Repas livrés à domicile, micro-mobilité urbaine (trottinettes et vélos électriques), services à la personne et maison connectée : réduisez vos dépenses quotidiennes avec les primes d'inscription Uber Eats, Dott, Yoojo, Navimow et Imou.",
        subtitle: "Services pratiques pour le quotidien"
    },
    "Outils Numériques": {
        intro: "Graphisme, créativité, freelance et productivité en ligne : profitez de crédits offerts et réductions exclusives sur les outils leaders comme Canva et Fiverr pour développer vos projets digitaux à moindre coût.",
        subtitle: "Productivité & création digitale"
    },
    "Sport & Santé": {
        intro: "La nutrition sportive, les compléments alimentaires et le bien-être physique connaissent une véritable révolution axée sur la santé et la pureté. Que vous recherchiez de la whey native française, des oméga 3 ou des vitamines biodisponibles, profitez de réductions exclusives chez Nutripure et MyProtein.",
        subtitle: "Performance sportive & micronutrition santé"
    },
    "Énergie & Forfaits": {
        intro: "Changer de forfait mobile ou de box internet est devenu le moyen le plus rapide d'alléger ses factures mensuelles. Les opérateurs récompensent le parrainage avec des remises directes sur factures dès l'activation de votre nouvelle ligne.",
        subtitle: "Réduisez vos factures fixes"
    },
    "Jeux & Gains": {
        intro: "Le secteur des applications de marche rémunérée, sondages et jeux récompense l'activité des utilisateurs. Recevez des bonus de bienvenue en argent ou cartes cadeaux sur WeWard, Macadam, Freecash et Swagbucks dès votre inscription.",
        subtitle: "Démarrage ludique & gains réels"
    },
    "Paris Sportifs & Poker": {
        intro: "Le secteur des paris sportifs et du poker en ligne propose des offres de bienvenue très attractives sous forme de premier pari remboursé (freebets) ou de bonus de premier dépôt. Profitez de nos codes de parrainage validés pour débuter sur Winamax ou Unibet.",
        subtitle: "Optimisez vos premiers pronostics"
    }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const categories = Array.from(new Set(referrals.map(r => r.category)));
    const originalCategory = categories.find(c => slugifyCategory(c) === slug);

    if (!originalCategory) {
        return {};
    }

    const currentYear = new Date().getFullYear();

    const categoryTitles: Record<string, string> = {
        "Banque & Finance": `Codes Parrainage Banque en Ligne ${currentYear} : Primes Offertes`,
        "Crypto": `Codes Parrainage Crypto ${currentYear} : Bonus & BTC Offerts`,
        "Cashback": `Codes Parrainage Cashback ${currentYear} : iGraal, Poulpeo, Joko`,
        "Shopping & Mode": `Codes Parrainage Shopping & Mode ${currentYear} : Vinted, Whatnot`,
        "Maison & Mobilité": `Codes Parrainage Mobilité & Maison ${currentYear} : Uber Eats, Dott`,
        "Outils Numériques": `Codes Parrainage Outils Numériques ${currentYear} : Canva, Fiverr`,
        "Sport & Santé": `Codes Parrainage Sport & Santé ${currentYear} : Réductions & Nutrition`,
        "Énergie & Forfaits": `Codes Parrainage Forfaits & Énergie ${currentYear} : Bons Plans`,
        "Jeux & Gains": `Codes Parrainage Jeux & Marche ${currentYear} : Bonus & Gains Réels`,
        "Paris Sportifs & Poker": `Codes Parrainage Paris Sportifs & Poker ${currentYear} : Freebets`,
    };

    const categoryDescs: Record<string, string> = {
        "Banque & Finance": `Comparez les meilleurs codes de parrainage banque en ligne ${currentYear} : Fortuneo, Revolut, N26, Sumeria, BoursoBank. Jusqu'à 200€ de prime !`,
        "Crypto": `Les meilleurs codes parrainage crypto ${currentYear} : Binance, Coinbase, Bitstack, SwissBorg, Coinhouse. Bonus BTC et réductions de frais.`,
        "Cashback": `Codes parrainage cashback vérifiés en ${currentYear} : iGraal, eBuyClub, Poulpeo, Joko. Touchez du cash réel immédiatement sur vos achats.`,
        "Shopping & Mode": `Codes promo shopping, seconde main et enchères live en ${currentYear} : Vinted, Whatnot, Voggt, AliExpress. Bons d'achat vérifiés.`,
        "Maison & Mobilité": `Codes parrainage livraison et mobilité urbaine en ${currentYear} : Uber Eats, Dott, Yoojo, Navimow. Réductions et trajets offerts.`,
        "Outils Numériques": `Codes promo et parrainages outils digitaux et freelance en ${currentYear} : Canva, Fiverr. Crédits offerts pour vos projets.`,
        "Sport & Santé": `Meilleurs codes parrainage sport, fitness et compléments alimentaires en ${currentYear} : Nutripure, MyProtein. Réductions et livraison offerte.`,
        "Énergie & Forfaits": `Codes parrainage forfaits mobiles et box internet ${currentYear} : économisez sur vos factures avec des remises vérifiées.`,
        "Jeux & Gains": `Codes parrainage marche rémunérée et applications de gains en ${currentYear} : WeWard, Freecash, Macadam. Bonus de bienvenue garantis.`,
        "Paris Sportifs & Poker": `Offres parrainage paris sportifs et poker ${currentYear} : Winamax et Unibet. Jusqu'à 140€ de bonus de bienvenue vérifiés !`,
    };

    const rawTitle = categoryTitles[originalCategory] || `Parrainages ${originalCategory} ${currentYear} : Offres Offertes`;
    const rawDesc = categoryDescs[originalCategory] || `Meilleures offres de parrainage et codes promo ${originalCategory} en ${currentYear}. Primes de bienvenue testées et vérifiées.`;

    const title = rawTitle.length <= 60 ? rawTitle : rawTitle.slice(0, 59).trim() + '…';
    const desc = rawDesc.length <= 150 ? rawDesc : rawDesc.slice(0, 149).trim() + '…';

    return {
        title,
        description: desc,
        alternates: {
            canonical: `/categorie/${slug}`
        },
        openGraph: {
            title,
            description: desc,
            url: `https://codes-de-parrainages.com/categorie/${slug}`,
            images: [
                {
                    url: "/og-default.jpg",
                    width: 1200,
                    height: 630,
                    alt: `Codes Parrainage ${originalCategory}`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: desc,
            images: ["/og-default.jpg"],
        },
    };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const originalCategory = Array.from(new Set(referrals.map(r => r.category))).find(
        cat => slugifyCategory(cat) === slug
    );

    if (!originalCategory) {
        notFound();
    }

    const categoryReferrals = referrals.filter((r) => r.category === originalCategory);
    const categoryGuides = guides.filter((g) => g.category === originalCategory);
    const currentYear = new Date().getFullYear();

    const itemListJsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `Offres de parrainage ${originalCategory}`,
        "numberOfItems": categoryReferrals.length,
        "itemListElement": categoryReferrals.map((ref, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": `Code parrainage ${ref.name} : ${ref.advantage}`,
            "url": `https://codes-de-parrainages.com/parrainage-${ref.slug}`
        }))
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Accueil",
                "item": "https://codes-de-parrainages.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": `Catégorie ${originalCategory}`,
                "item": `https://codes-de-parrainages.com/categorie/${slug}`
            }
        ]
    };

    return (
        <main className="flex flex-col items-center min-h-screen pb-16 pt-5 px-4 max-w-7xl mx-auto">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <div className="w-full text-center mb-6 relative">
                <nav className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 mb-4 overflow-x-auto whitespace-nowrap">
                    <Link href="/" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                        <Home size={13} />
                        <span>Accueil</span>
                    </Link>
                    <ChevronRight size={12} className="text-slate-300 flex-shrink-0" />
                    <span className="text-slate-900 font-bold uppercase tracking-wider text-[11px]">
                        {originalCategory}
                    </span>
                </nav>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2 leading-tight">
                    Codes Parrainage <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{originalCategory}</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
                    Comparez les meilleures offres et primes vérifiées en {currentYear} pour la thématique {originalCategory}.
                </p>
            </div>

            <div className="w-full">
                <h2 className="sr-only">Liste des offres de parrainage {originalCategory}</h2>
                <ReferralGrid
                    referrals={categoryReferrals}
                    activeCategoryName={originalCategory}
                />
            </div>

            {/* Guides Section */}
            {categoryGuides.length > 0 && (
                <div className="w-full max-w-5xl mt-24 px-4 lg:px-0">
                    <h2 className="text-3xl flex items-center gap-3 font-bold text-slate-900 dark:text-white mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                        <BookOpen className="text-primary" size={32} />
                        Nos guides et astuces {originalCategory}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {categoryGuides.map((g) => (
                            <Link href={`/guides/${g.slug}`} key={g.slug} className="group glass-card bg-white/50 dark:bg-slate-900/50 p-8 rounded-[2rem] hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all block h-full border border-slate-200 dark:border-slate-800">
                                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary mb-3">
                                    {g.title}
                                </h3>
                                <p className="text-sm text-slate-500 mb-6 line-clamp-2">
                                    {g.excerpt}
                                </p>
                                <div className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                                    Lire le guide <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Texte SEO pour enrichir la page catégorie */}
            <div className="w-full max-w-4xl mx-auto mt-24 p-10 glass-card bg-white/50 dark:bg-slate-900/50">
                <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight border-l-4 border-primary pl-6">
                        Expertise & Conseils : {originalCategory}
                    </h2>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">
                        {categorySeoContent[originalCategory]?.subtitle || `Les opportunités en ${originalCategory}`}
                    </h3>
                    <p>
                        {categorySeoContent[originalCategory]?.intro || `Le secteur de la thématique ${originalCategory} est en pleine mutation en 2026. Pour récompenser votre fidélité, les meilleures plateformes proposent des programmes de parrainage exclusifs.`}
                    </p>
                    <p>
                        Notre catalogue liste les offres testées et vérifiées. En utilisant nos codes d&apos;invitation, vous profitez de :
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-10 not-prose">
                        <div className="p-6 rounded-2xl bg-white/50 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-800/50">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-2">💰 Primes de cash</h3>
                            <p className="text-sm">Argent crédité immédiatement sur votre compte.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/50 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-800/50">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-2">🛡️ Sécurité garantie</h3>
                            <p className="text-sm">Toutes nos offres sont validées manuellement.</p>
                        </div>
                    </div>
                    <p className="text-sm font-bold opacity-60 uppercase tracking-widest mt-12 bg-slate-100 dark:bg-slate-800 py-2 px-4 rounded-xl inline-block">
                        ⚠️ Important : Offres limitées dans le temps
                    </p>
                </div>
            </div>
        </main>
    );
}
