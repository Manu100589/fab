import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO, EXPERTISES } from '../../data/content';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  preselectedProjectType?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  projectType: '',
  description: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedProjectType,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      // Unique Section 8 Transition: Opposing Split Curtain (left coordinates, right form)
      gsap.fromTo(
        '.contact-left-panel',
        { x: -46, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-right-panel',
        { x: 46, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          delay: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
      setSubmitted(false);
    }
  }, [preselectedProjectType]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Veuillez renseigner votre nom complet, votre téléphone et votre adresse e-mail.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!form.description.trim()) {
      setError('Veuillez décrire brièvement votre besoin ou votre projet.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Demande de projet — ${form.projectType || 'FAB CONSTRUCTION'}`
    );
    const body = encodeURIComponent(
      `Bonjour FAB CONSTRUCTION,\n\nNom complet : ${form.fullName}\nTéléphone : ${form.phone}\nE-mail : ${form.email}\nType de projet : ${form.projectType || 'Non précisé'}\n\nDescription du besoin :\n${form.description}\n`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 lg:py-32 border-t border-[#17246F]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F5B923]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17246F]">
              CONTACT &amp; DEVIS
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.025em] text-[#17246F]">
            PARLONS DE VOTRE PROJET.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#20242D]/75">
            Décrivez-nous votre besoin technique ou contactez directement notre équipe par
            téléphone ou par e-mail.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Direct Contact Coordinates */}
          <div className="contact-left-panel lg:col-span-5 space-y-6">
            <div className="bg-[#17246F] p-7 sm:p-9 text-white space-y-7 shadow-xl">
              <div className="flex items-start gap-3.5 border-b border-white/15 pb-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F5B923] text-[#17246F]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
                    Coordonnées officielles
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">
                    {CONTACT_INFO.company}
                  </h3>
                </div>
              </div>

              {/* Phones */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Téléphones
                </p>
                <div className="space-y-2.5">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="group flex items-center gap-3 text-base font-medium text-white hover:text-[#F5B923] transition-colors"
                    >
                      <span className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 group-hover:border-[#F5B923] group-hover:bg-[#F5B923]/15 transition-colors">
                        <Phone className="h-4 w-4 text-[#F5B923]" />
                      </span>
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Adresse e-mail
                </p>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="group flex items-center gap-3 text-base font-medium text-white hover:text-[#F5B923] transition-colors break-all"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5 group-hover:border-[#F5B923] group-hover:bg-[#F5B923]/15 transition-colors">
                    <Mail className="h-4 w-4 text-[#F5B923]" />
                  </span>
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>

              {/* Location */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Localisation
                </p>
                <div className="flex items-center gap-3 text-base font-medium text-white">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5">
                    <MapPin className="h-4 w-4 text-[#F5B923]" />
                  </span>
                  <span>{CONTACT_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Map placeholder note (Google Maps only after exact address confirmation) */}
            <div className="border border-[#17246F]/15 bg-[#F3F5F8] p-5 text-xs leading-relaxed text-[#20242D]/75">
              <p className="font-semibold uppercase tracking-[0.16em] text-[#17246F] mb-1.5">
                Zone d’intervention — Cameroun
              </p>
              <p>
                Intervention sur Yaoundé, Douala et l’ensemble du territoire. La carte Google
                Maps interactive sera intégrée dès confirmation de l’adresse exacte du siège.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="contact-right-panel lg:col-span-7">
            <div className="border border-[#17246F]/15 bg-[#F3F5F8]/70 p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-6">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center bg-[#17246F] text-[#F5B923]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-[#17246F]">
                      Demande enregistrée
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#20242D]/80">
                      Merci <strong>{form.fullName}</strong>. Votre demande concernant{' '}
                      <strong>{form.projectType || 'votre projet'}</strong> a bien été préparée.
                      Vous pouvez également la transmettre directement via votre messagerie.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 bg-[#F5B923] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#17246F] hover:bg-[#17246F] hover:text-white transition-colors"
                    >
                      <span>Ouvrir dans ma messagerie</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center gap-2 border border-[#17246F]/25 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#17246F] hover:border-[#17246F] transition-colors cursor-pointer"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#17246F]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Ex. Jean-Paul Kamga"
                        className="w-full border border-[#17246F]/20 bg-white px-4 py-3.5 text-sm text-[#20242D] placeholder:text-[#20242D]/40 focus:border-[#17246F] focus:outline-none focus:ring-2 focus:ring-[#F5B923]/40 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#17246F]"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+237 6XX XXX XXX"
                        className="w-full border border-[#17246F]/20 bg-white px-4 py-3.5 text-sm text-[#20242D] placeholder:text-[#20242D]/40 focus:border-[#17246F] focus:outline-none focus:ring-2 focus:ring-[#F5B923]/40 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#17246F]"
                      >
                        Adresse e-mail *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="votre.email@exemple.com"
                        className="w-full border border-[#17246F]/20 bg-white px-4 py-3.5 text-sm text-[#20242D] placeholder:text-[#20242D]/40 focus:border-[#17246F] focus:outline-none focus:ring-2 focus:ring-[#F5B923]/40 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#17246F]"
                      >
                        Type de projet
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                        className="w-full border border-[#17246F]/20 bg-white px-4 py-3.5 text-sm text-[#20242D] focus:border-[#17246F] focus:outline-none focus:ring-2 focus:ring-[#F5B923]/40 transition-all"
                      >
                        <option value="">Sélectionner un domaine...</option>
                        {EXPERTISES.map((exp) => (
                          <option key={exp.id} value={exp.title}>
                            {exp.title}
                          </option>
                        ))}
                        <option value="Autre projet de construction / ingénierie">
                          Autre projet de construction / ingénierie
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="description"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#17246F]"
                    >
                      Description du besoin *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      required
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Précisez la nature du projet, la localisation souhaitée et vos attentes principales..."
                      className="w-full border border-[#17246F]/20 bg-white px-4 py-3.5 text-sm text-[#20242D] placeholder:text-[#20242D]/40 focus:border-[#17246F] focus:outline-none focus:ring-2 focus:ring-[#F5B923]/40 transition-all resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#20242D]/60">
                      * Champs obligatoires. Vos informations restent strictement confidentielles.
                    </p>
                    <MagneticButton
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 bg-[#17246F] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-[#F5B923] hover:text-[#17246F] transition-colors cursor-pointer"
                    >
                      <span>Envoyer la demande</span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
