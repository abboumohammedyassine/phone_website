import Link from "next/link";
import { Truck, ShieldCheck, Phone, Mail, Instagram, Facebook } from "lucide-react";

// ─── Liens réseaux sociaux ───────────────────────────────────────────────
// Collez ici l'adresse EXACTE de chaque page (copiée depuis la barre d'adresse du navigateur).
// Une adresse laissée vide ("") masque l'icône correspondante.
// On peut aussi les définir dans Vercel (NEXT_PUBLIC_FACEBOOK_URL, NEXT_PUBLIC_TIKTOK_URL,
// NEXT_PUBLIC_INSTAGRAM_URL) : la variable est prioritaire sur la valeur ci-dessous.
const FACEBOOK_URL =
  process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || "https://www.facebook.com/share/1A1tRCRguv/";
const TIKTOK_URL =
  process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() || "https://www.tiktok.com/@phonehousemaghnia2";
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "";

const socialClass =
  "flex h-9 w-9 items-center justify-center rounded-full border border-carbon-600 text-steel-400 transition hover:border-amber-500 hover:text-amber-500";

// lucide-react n'a pas d'icône TikTok : on dessine la sienne.
function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-carbon-700 bg-carbon-950 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-display text-xl font-700">
              Phone House <span className="text-amber-500">Maghnia2</span>
            </Link>
            <p className="mt-3 text-sm text-steel-400 leading-relaxed">
              Votre destination tech en Algérie. Paiement à la livraison, partout dans les 58 wilayas.
            </p>
            {(FACEBOOK_URL || TIKTOK_URL || INSTAGRAM_URL) && (
              <div className="mt-4 flex gap-3">
                {FACEBOOK_URL && (
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className={socialClass}
                  >
                    <Facebook size={16} />
                  </a>
                )}
                {TIKTOK_URL && (
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className={socialClass}
                  >
                    <TikTokIcon size={16} />
                  </a>
                )}
                {INSTAGRAM_URL && (
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={socialClass}
                  >
                    <Instagram size={16} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Catalogue */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-steel-400">
              Catalogue
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/catalogue?cat=telephones", label: "Téléphones" },
                { href: "/catalogue?cat=pc", label: "PC & Portables" },
                { href: "/catalogue?cat=audio", label: "Audio" },
                { href: "/catalogue?cat=accessoires", label: "Accessoires" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-steel-400 transition hover:text-porcelain">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Infos */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-steel-400">
              Informations
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/livraison", label: "Livraison & délais" },
                { href: "/suivi", label: "Suivre ma commande" },
                { href: "/retours", label: "Politique de retour" },
                { href: "/garantie", label: "Garantie produits" },
                { href: "/cgv", label: "CGV" },
                { href: "/mentions-legales", label: "Mentions légales" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-steel-400 transition hover:text-porcelain">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-steel-400">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-steel-400">
                <Phone size={14} className="shrink-0 text-amber-500" />
                <a href="tel:+213542900219" className="hover:text-porcelain transition">
                  0542 90 02 19
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-steel-400">
                <Mail size={14} className="shrink-0 text-amber-500" />
                <a href="mailto:contact@phonehouse-maghnia.com" className="hover:text-porcelain transition">
                  contact@phonehouse-maghnia.com
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-carbon-700 bg-carbon-900 p-4">
              <div className="flex items-center gap-2 text-sm">
                <Truck size={14} className="text-cyan-400" />
                <span className="text-steel-300">Livraison Yalidine COD</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <ShieldCheck size={14} className="text-green-400" />
                <span className="text-steel-300">Produits garantis</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-carbon-800 pt-6 text-xs text-steel-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Phone House Maghnia2. Tous droits réservés.</p>
          <p>Paiement 100% à la livraison — Aucune carte requise</p>
        </div>
      </div>
    </footer>
  );
}
