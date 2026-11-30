import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONTACT_EMAIL as EMAIL, PORTFOLIO_URL, PRIVACY_PATHS } from "@/lib/site-metadata";
import type { Language } from "@/lib/site-language";
import { ArrowUpRight } from "lucide-react";
import emblem from "./bm-glass-front.webp";
import type { GallerySection } from "@/lib/gallery-sections";

const problems = [
  "Une infrastructure créée à la main, que personne n’ose plus toucher",
  "Des pipelines CI/CD fragiles, lents ou encore trop manuels",
  "Des déploiements Docker / Kubernetes différents d’une équipe à l’autre",
  "Peu de documentation, peu de visibilité quand un incident survient",
  "Le besoin de poser des fondations solides avant de grandir",
];

const services = [
  {
    n: "I",
    need: "« Notre infrastructure n’est pas reproductible. »",
    title: "Infrastructure Cloud automatisée",
    body: "Je reprends votre existant et le transforme en Infrastructure as Code claire et maintenable, que vos équipes peuvent faire évoluer sans moi.",
    points: [
      "Audit et structuration IaC",
      "Standards Terraform sur AWS, Azure ou OCI",
      "Environnements reproductibles et documentés",
    ],
  },
  {
    n: "II",
    need: "« Chaque mise en production est un pari. »",
    title: "CI/CD & industrialisation",
    body: "Je fiabilise vos chaînes de build, test et déploiement pour des releases prévisibles, moins d’étapes manuelles et un retour arrière maîtrisé.",
    points: [
      "GitHub Actions et GitLab CI",
      "Déploiements Docker industrialisés",
      "Releases, gestion d’erreurs et rollback",
    ],
  },
  {
    n: "III",
    need: "« Kubernetes est devenu difficile à gouverner. »",
    title: "Kubernetes & Platform Engineering",
    body: "Je standardise vos déploiements conteneurisés et pose une plateforme interne à la mesure de la maturité de vos équipes, sans sur-ingénierie.",
    points: [
      "Standards Kubernetes, Helm et GitOps",
      "Observabilité et diagnostic opérationnel",
      "Patterns réutilisables pour les équipes",
    ],
  },
  {
    n: "IV",
    need: "« Nos équipes doivent monter en autonomie. »",
    title: "Formation & transfert de compétences",
    body: "Ateliers pratiques sur Cloud, CI/CD, Terraform, Docker ou Kubernetes, pensés à partir de vos propres systèmes plutôt que d’exemples théoriques.",
    points: [
      "Ateliers terrain et vulgarisation",
      "Accompagnement à la montée en compétence",
      "Documentation et passation opérationnelle",
    ],
  },
  {
    n: "V",
    need: "« Notre facture cloud augmente sans visibilité claire. »",
    title: "FinOps & optimisation des coûts cloud",
    body: "J’analyse vos dépenses cloud, identifie les ressources sous-utilisées et priorise les optimisations en tenant compte des performances et des contraintes opérationnelles.",
    points: [
      "Analyse des consommations et des principaux postes de dépenses",
      "Dimensionnement des ressources et suppression des ressources inutilisées",
      "Suivi budgétaire et recommandations priorisées",
    ],
  },
];

// Keep all steps readable during SSR and when motion is reduced.
function MethodTimeline({
  children,
  translate,
  active,
}: {
  children: ReactNode;
  active: boolean;
  translate: (text: string) => string;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const [reveal, setReveal] = useState<"static" | "waiting" | "visible">("static");

  useEffect(() => {
    const list = listRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!active || !list || motion.matches || !("IntersectionObserver" in window)) return;

    setReveal("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setReveal("visible");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    observer.observe(list);

    const stopMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      setReveal("static");
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopMotion);
    };
  }, [active]);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-32">
      {children}
      <div className="relative mt-20">
        <div
          aria-hidden="true"
          data-reveal={reveal}
          className="method-track absolute left-[1.15rem] top-0 h-full w-px bg-signal md:left-0 md:top-[1.15rem] md:h-px md:w-full"
        />
        <ol ref={listRef} className="timeline relative grid gap-0 md:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.n}
              data-reveal={reveal}
              style={{ animationDelay: `${index * 180}ms` }}
              className="timeline-step group relative pb-12 pl-14 md:pb-0 md:pl-0 md:pr-8"
            >
              <span className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-foreground bg-card font-mono text-xs transition-colors duration-300 group-hover:border-signal group-hover:text-signal-deep md:static">
                {step.n}
              </span>
              <h3 className="pt-1 font-display text-2xl [overflow-wrap:anywhere] hyphens-auto md:mt-8 md:pt-0 md:text-3xl">
                {translate(step.t)}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{translate(step.d)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const steps = [
  {
    n: "01",
    t: "Découverte",
    d: "Nous clarifions votre contexte, vos objectifs, vos contraintes techniques, vos délais et les problèmes à résoudre en priorité.",
  },
  {
    n: "02",
    t: "Évaluation",
    d: "J’analyse l’existant : infrastructure, pipelines, déploiements, documentation, sécurité, observabilité et points de friction opérationnels.",
  },
  {
    n: "03",
    t: "Plan d’action",
    d: "Vous obtenez une roadmap claire, priorisée et directement exploitable, avec les actions à forte valeur ajoutée en premier.",
  },
  {
    n: "04",
    t: "Implémentation",
    d: "Je mets en place les améliorations validées, avec documentation, transfert de connaissance et attention portée à la maintenabilité.",
  },
];

const formats: [string, string][] = [
  ["Audit court", "3 à 5 jours"],
  ["Renfort projet", "Quelques semaines"],
  ["Mission longue", "Cloud, DevOps, Platform"],
  ["Formation d’équipe", "Ateliers et support"],
];

export function ConsultingSection({
  section,
  language,
  translate: t,
  active,
}: {
  section: Exclude<GallerySection, "experiences">;
  language: Language;
  translate: (text: string) => string;
  active: boolean;
}) {
  switch (section) {
    case "profil":
      return (
        <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
          <div className="section-entrance grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-20">
            <div>
              <h2 className="mt-5 font-display text-3xl font-light leading-tight md:text-5xl">
                {t("Un consultant senior qui livre — et qui transmet.")}
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>
                  {t(
                    "Je suis Badis Merakchi, consultant indépendant Cloud & DevOps basé près de Genève. J’interviens sur l’automatisation d’infrastructure, les pipelines CI/CD, les environnements cloud et les fondations Platform Engineering, dans des contextes techniques exigeants.",
                  )}
                </p>
                <p>
                  {t(
                    "Ma conviction : les meilleures solutions sont simples, robustes et adaptées à la maturité de l’équipe. Je ne complexifie pas l’existant, je le rends fiable, lisible et exploitable par ceux qui le feront vivre.",
                  )}
                </p>
              </div>
            </div>
            <dl className="self-center border-t border-foreground">
              {(
                [
                  ["Cloud & IaC", "Terraform · AWS · Azure · OCI"],
                  ["Delivery", "CI/CD · Docker · Automatisation"],
                  ["Plateforme", "Kubernetes · Helm · GitOps"],
                  ["Transmission", "Formateur, documentation, ateliers"],
                ] as [string, string][]
              ).map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col gap-1 border-b border-rule py-5 sm:flex-row sm:justify-between"
                >
                  <dt className="font-medium">{t(k)}</dt>
                  <dd className="font-mono text-sm text-muted-foreground">{t(v)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="section-entrance mt-10 grid gap-5 border-t border-rule pt-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-light">
                {t("Découvrez mon travail technique")}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {t(
                  "Retrouvez mes réalisations, mes projets et mes choix techniques sur mon portfolio pour mieux découvrir mon profil et ma manière de travailler.",
                )}
              </p>
            </div>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="action-link inline-flex min-h-11 items-center justify-self-start gap-3 rounded-full border border-foreground/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-signal hover:text-signal-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              {t("Explorer mon portfolio")}
              <span aria-hidden="true" className="link-arrow link-arrow-diagonal">
                ↗
              </span>
              <span className="sr-only">{t("(nouvel onglet)")}</span>
            </a>
          </div>

          <div className="section-entrance mt-14 md:mt-16">
            <p className="eyebrow text-muted-foreground">{t("Formats d’intervention")}</p>
            <div className="mt-6 grid grid-cols-2 border-l border-t border-rule md:grid-cols-4">
              {formats.map(([label, d]) => (
                <div key={label} className="border-b border-r border-rule p-6">
                  <p className="font-display text-xl">{t(label)}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{t(d)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "prestations":
      return (
        <>
          <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
            <div className="section-entrance flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="mt-5 max-w-2xl font-display text-3xl font-light leading-tight md:text-5xl">
                  {t("Partir de votre problème, pas d’un catalogue d’outils.")}
                </h2>
              </div>
              <p className="max-w-sm text-muted-foreground">
                {t(
                  "Cinq domaines d’intervention, toujours avec la même exigence : simple, robuste, documenté.",
                )}
              </p>
            </div>
            <div className="mt-16 border-t border-foreground">
              {services.map((s) => (
                <article
                  key={s.n}
                  className="service-stratum section-entrance grid gap-6 border-b border-rule py-10 md:grid-cols-[4rem_1fr_1.2fr] md:gap-10 md:py-14"
                >
                  <span className="font-display text-2xl italic text-signal">{s.n}</span>
                  <div>
                    <p className="font-display text-xl italic text-muted-foreground">{t(s.need)}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">{t(s.title)}</h3>
                  </div>
                  <div>
                    <p className="leading-relaxed text-muted-foreground">{t(s.body)}</p>
                    <ul className="mt-5 space-y-2 text-sm">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="text-signal">—</span>
                          {t(p)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="border-t border-rule">
            <div className="section-entrance mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.6fr] md:px-10 md:py-28">
              <div>
                <p className="eyebrow text-signal-light">{t("Vos enjeux")}</p>
                <h2 className="mt-5 font-display text-3xl font-light leading-tight md:text-5xl">
                  {t("Vous vous reconnaissez peut‑être ici.")}
                </h2>
              </div>
              <ol className="divide-y divide-rule border-y border-rule">
                {problems.map((p, i) => (
                  <li key={p} className="flex gap-6 py-5 text-lg leading-snug md:text-xl">
                    <span className="pt-1 font-mono text-xs text-signal-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(p)}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </>
      );
    case "methode":
      return (
        <section className="method-content">
          <MethodTimeline translate={t} active={active}>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-7xl">
              {t("Une intervention structurée, ")}
              <em>{t("du cadrage à la livraison")}</em>
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t(
                "Chaque mission commence par une compréhension claire du contexte. L’objectif n’est pas d’ajouter des outils, mais de résoudre les bons problèmes dans le bon ordre.",
              )}
            </p>
          </MethodTimeline>
        </section>
      );
    case "contact":
      return (
        <section className="contact-room">
          <div className="contact-invitation">
            <h2>
              {t("Parlons de votre")} <em>{t("prochain projet.")}</em>
            </h2>
            <p>
              {t(
                "Un déploiement à fiabiliser, une migration à préparer ou une équipe à renforcer ? Dites-moi où vous en êtes et ce que vous aimeriez débloquer.",
              )}
            </p>
            <div className="contact-facts">
              <p>
                <span className="contact-status" aria-hidden="true" />
                {t("Réponse sous 24 h")}
              </p>
              <p>
                {t("Région de Genève")} <span aria-hidden="true">·</span>{" "}
                {t("Sur site ou à distance")}
              </p>
            </div>
          </div>
          <div className="contact-card">
            <div className="contact-signature">
              <img src={emblem} width="120" height="120" alt="" loading="lazy" />
              <div>
                <h3>Badis Merakchi</h3>
                <p>{t("Consultant Cloud & DevOps")}</p>
              </div>
            </div>
            <a href={`mailto:${EMAIL}`} className="contact-email">
              <span>
                <small>{t("Écrivez-moi")}</small>
                {EMAIL}
              </span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/merakchi"
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              {t("Me retrouver sur LinkedIn")} <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{t("(nouvel onglet)")}</span>
            </a>
          </div>
          <p className="contact-privacy">
            {t("Les informations transmises par email servent à répondre à votre demande.")}{" "}
            <a href={PRIVACY_PATHS[language]}>{t("Confidentialité")}</a>
          </p>
        </section>
      );
  }
}
