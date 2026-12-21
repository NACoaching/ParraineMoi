import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Search, Award, Home, ChevronRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
    title: 'À Propos & Méthodologie — Codes de Parrainages',
    description: 'Découvrez qui édite codes-de-parrainages.com (Nolwen Albanesi, EI), notre méthode de vérification des offres de bienvenue, notre transparence éditoriale et nos limites YMYL.',
    alternates: {
        canonical: "/a-propos",
    },
};

const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Codes de Parrainages",
    "url": "https://codes-de-parrainages.com",
    "logo": "https://codes-de-parrainages.com/favicon.png",
    "description": "Répertoire indépendant et transparent de programmes de parrainage et offres de bienvenue.",
    "founder": {
        "@type": "Person",
        "name": "Nolwen Albanesi",
        "jobTitle": "Éditeur indépendant (EI)"
    },
    "knowsAbout": ["Banques en ligne", "Finances personnelles", "Cryptomonnaies", "Programmes de parrainage"]
};

export default function AboutPage() {
    return (
        <main className="min-h-screen px-4 py-5 sm:px-6 sm:py-10 max-w-4xl mx-auto">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
            />
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-6 overflow-x-auto whitespace-nowrap">
                <Link href="/" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                    <Home size={13} />
                    <span>Accueil</span>
                </Link>
                <ChevronRight size={12} className="text-slate-300 shrink-0" />
                <span className="text-slate-900 font-semibold truncate">
                    Notre Méthodologie
                </span>
            </nav>

            <header className="mb-8 text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold mb-3">
                    <ShieldCheck size={13} />
                    <span>Transparence & Indépendance</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
                    À propos &amp; <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Démarche Éditoriale</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Qui publie codes-de-parrainages.com, comment les conditions d&apos;offres sont vérifiées, comment le site se finance et quelles sont nos limites en matière financière (YMYL).
                </p>
            </header>

            <div className="space-y-6">
                <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <Search size={20} />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                            La genèse du projet
                        </h2>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3">
                        <p>
                            Comme beaucoup d&apos;internautes, j&apos;en avais assez de perdre mon temps sur des plateformes de coupons truffées de codes périmés, de liens d&apos;affiliation déguisés et de primes fantômes destinées uniquement à générer des clics.
                        </p>
                        <p>
                            <strong>Codes de Parrainages</strong> a été créé avec une obsession : proposer un répertoire clair, ergonomique et 100% fiable, où chaque offre est vérifiée et maintenue à jour semaine après semaine.
                        </p>
                    </div>
                </section>

                <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                            <ShieldCheck size={20} />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                            Méthode de vérification &amp; transparence
                        </h2>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3">
                        <p>
                            Les primes de bienvenue (banques en ligne, courtiers, plateformes crypto, cashback) évoluent fréquemment. Notre démarche distingue clairement :
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                <div className="font-bold text-slate-900 text-xs mb-1 flex items-center gap-1">
                                    <CheckCircle2 size={13} className="text-emerald-600" />
                                    1. Comptes testés personnellement
                                </div>
                                <p className="text-[11px] text-slate-500">Sur nos offres phares (ex. Fortuneo, Deblock, Sumeria), les parcours d&apos;inscription et captures d&apos;écran proviennent de comptes réels de l&apos;éditeur.</p>
                            </div>
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                <div className="font-bold text-slate-900 text-xs mb-1 flex items-center gap-1">
                                    <CheckCircle2 size={13} className="text-emerald-600" />
                                    2. Conditions officielles vérifiées
                                </div>
                                <p className="text-[11px] text-slate-500">Les dépôts minimums, délais et plafonds sont relevés dans les CGU/CGV officielles. Une date de vérification n&apos;est affichée que lorsqu&apos;un contrôle réel a été fait.</p>
                            </div>
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                <div className="font-bold text-slate-900 text-xs mb-1 flex items-center gap-1">
                                    <CheckCircle2 size={13} className="text-emerald-600" />
                                    3. Transparence outils &amp; IA
                                </div>
                                <p className="text-[11px] text-slate-500">L&apos;éditeur utilise ponctuellement des outils d&apos;assistance éditoriale/IA pour structurer les tableaux et relire les guides, toujours vérifiés et assumés par l&apos;éditeur.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                            <Award size={20} />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                            Éditeur réel, affiliation &amp; avertissement YMYL
                        </h2>
                    </div>
                    <p>
                        <strong>codes-de-parrainages.com</strong> est édité en indépendant par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié à 63500 Orbeil (France), SIRET <strong>991 351 032 00024</strong> (SIREN : 991 351 032).
                    </p>
                    <p>
                        <strong>Financement :</strong> les liens et codes présents sur le site sont des liens de parrainage ou d&apos;affiliation (identifiés par <code className="text-[11px] bg-slate-100 px-1 py-0.5 rounded">rel=&quot;nofollow sponsored&quot;</code>). Ils peuvent générer une prime ou une commission pour l&apos;éditeur sans aucun surcoût pour vous.
                    </p>
                    <p>
                        <strong>Avertissement financier :</strong> ce site fournit uniquement des informations pratiques sur les programmes de bienvenue. Il ne constitue ni un conseil en investissement, ni un conseil fiscal ou bancaire. Les actifs numériques (cryptomonnaies) et produits boursiers présentent un risque de perte en capital.
                    </p>
                    <p className="text-xs text-slate-500 pt-1">
                        <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
                            Contacter l&apos;éditeur
                        </Link>{' '}
                        ·{' '}
                        <Link href="/mentions-legales" className="text-blue-600 font-semibold hover:underline">
                            Mentions légales
                        </Link>{' '}
                        ·{' '}
                        <Link href="/politique-de-confidentialite" className="text-blue-600 font-semibold hover:underline">
                            Politique de confidentialité
                        </Link>
                    </p>
                </section>
            </div>
        </main>
    );
}
