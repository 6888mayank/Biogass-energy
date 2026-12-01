import { Linkedin, UserRound } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

/**
 * Team members — add more entries here as the team grows.
 * Replace the placeholder block with a photo URL when available.
 */
const TEAM = [
  {
    name: 'Vivek',
    role: 'Director',
    // TODO: replace with real photo URL, e.g. '/leadership/vivek.jpg'
    photo: null as string | null,
    linkedin: null as string | null,
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="section-pad bg-offwhite dark:bg-forest-900">
      <div className="container-x">
        <SectionHeading eyebrow="Leadership" title="The people behind Ecoflame" />

        <div className="mt-14 flex flex-wrap justify-center gap-8">
          {TEAM.map((member) => (
            <article key={member.name} className="reveal card card-hover w-full max-w-xs p-8 text-center">
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-forest-600 to-forest-800 ring-4 ring-leaf/25">
                {member.photo ? (
                  <img src={member.photo} alt={`Portrait of ${member.name}`} className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <UserRound size={52} className="text-leaf-light" aria-hidden="true" />
                )}
              </div>
              <h3 className="heading-3 mt-6 text-xl">{member.name}</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-copper-500">{member.role}</p>
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-600/[0.08] px-4 py-2 text-xs font-semibold text-forest-600 transition-colors hover:bg-forest-600 hover:text-white dark:bg-leaf/10 dark:text-leaf"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <Linkedin size={14} aria-hidden="true" /> LinkedIn
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
