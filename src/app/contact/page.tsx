import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight, Mail, Tag } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Contact — Codes de Parrainages',
    description: 'Un code de parrainage expiré, une prime bancaire modifiée ou une proposition annonceur ? Écrivez à Nolwen Albanesi, éditeur de codes-de-parrainages.com.',
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <main className="min-h-screen px-4 py-5 sm:px-6 sm:py-10 max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-6 overflow-x-auto whitespace-nowrap">
                <Link href="/" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                    <Home size={13} />
                    <span>Accueil</span>
                </Link>
                <ChevronRight size={12} className="text-slate-300 shrink-0" />
                <span className="text-slate-900 font-semibold truncate">
                    Contact
                </span>
            </nav>

            {/* Header */}
            <header className="mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold mb-3">
                    <Tag size={13} />
                    <span>Signalement d&apos;offre &amp; partenariats</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
                    Écrire à <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Codes de Parrainages</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
                    Les primes de bienvenue et conditions d&apos;éligibilité bougent souvent chez les banques en ligne, courtiers et plateformes crypto. Si vous tombez sur un code expiré, un montant différent ou si vous représentez une marque qui souhaite référencer son programme, envoyez-nous un message.
                </p>
            </header>

            <div className="space-y-6">
                <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <Mail size={16} />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                            Nous joindre directement
                        </h2>
                    </div>
                    <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-600 space-y-1.5">
                        <li><strong>Lecteurs :</strong> signaler un lien ou code de parrainage obsolète, ou une condition modifiée (dépôt minimum, délai de versement).</li>
                        <li><strong>Annonceurs &amp; régies :</strong> soumettre un programme de parrainage ou d&apos;affiliation transparent.</li>
                    </ul>
                    <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-4">
                        <p className="text-xs text-slate-500 mb-1">Adresse e-mail directe :</p>
                        <a
                            href="mailto:contact@codes-de-parrainages.com"
                            className="text-base font-bold text-blue-700 hover:underline"
                        >
                            contact@codes-de-parrainages.com
                        </a>
                    </div>
                </section>

                <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                        Qui édite codes-de-parrainages.com ?
                    </h2>
                    <p>
                        Le site est édité en indépendant par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié à 63500 Orbeil (France), SIRET <strong>991 351 032 00024</strong> (SIREN : 991 351 032).
                    </p>
                    <p className="text-xs text-slate-500">
                        Merci de noter que nous n&apos;avons aucun accès aux dossiers clients des banques, courtiers ou plateformes crypto cités : pour un blocage KYC ou une prime non créditée, seul le support officiel de l&apos;établissement peut débloquer la situation. Retrouvez le cadre complet sur nos{' '}
                        <Link href="/mentions-legales" className="text-blue-600 hover:underline font-semibold">
                            Mentions Légales
                        </Link>{' '}
                        et notre{' '}
                        <Link href="/politique-de-confidentialite" className="text-blue-600 hover:underline font-semibold">
                            Politique de Confidentialité
                        </Link>
                        .
                    </p>
                </section>
            </div>
        </main>
    );
}
