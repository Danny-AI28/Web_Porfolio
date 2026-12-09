import { Award, Briefcase, ExternalLink, FolderGit2, GraduationCap, Mail, Phone } from 'lucide-react';
import { AUTHOR_PROFILE, type Locale } from '../data/portfolioData';

interface AuthorProfileSectionProps {
  locale: Locale;
}

export function AuthorProfileSection({ locale }: AuthorProfileSectionProps) {
  return (
    <section id="author" className="mx-auto mt-12 max-w-6xl space-y-6 px-4 sm:px-6">
      <div className="king-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#462c17]/15 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={AUTHOR_PROFILE.avatarUrl}
              alt={AUTHOR_PROFILE.fullName}
              className="h-20 w-20 rounded-3xl border-2 border-[#462c17] object-cover shadow-[0_4px_0_0_#462c17]"
            />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#462c17]">
                {AUTHOR_PROFILE.fullName}
              </h2>
              <p className="text-sm font-bold text-[#fa4092]">{AUTHOR_PROFILE.role[locale]}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold text-[#595554]">
                <a
                  href={`mailto:${AUTHOR_PROFILE.email}`}
                  className="flex items-center gap-1 hover:text-[#ff6a00]"
                >
                  <Mail className="h-3.5 w-3.5" /> {AUTHOR_PROFILE.email}
                </a>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" /> {AUTHOR_PROFILE.phone}
                </span>
              </div>
            </div>
          </div>

          <a
            href={AUTHOR_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="king-btn flex items-center gap-2 rounded-full bg-[#ff6a00] px-5 py-2 text-xs font-extrabold text-white"
          >
            github.com/{AUTHOR_PROFILE.handle}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
              <Briefcase className="h-5 w-5 text-[#ff6a00]" />
              {locale === 'vi' ? 'Kinh nghiệm làm việc' : 'Experience'}
            </h3>
            {AUTHOR_PROFILE.experience.map((exp) => (
              <div
                key={exp.company}
                className="rounded-2xl border-2 border-[#462c17]/20 bg-[#f7f4ef] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h4 className="font-bold text-[#462c17]">{exp.company}</h4>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#6d1233]">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#00835a]">{exp.role}</p>
                <ul className="mt-2 space-y-1 text-xs text-[#595554]">
                  {exp.highlights[locale].map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-3 pt-2">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                <FolderGit2 className="h-5 w-5 text-[#6d1233]" />
                {locale === 'vi' ? 'Các dự án dữ liệu khác' : 'Additional Data Projects'}
              </h3>
              {AUTHOR_PROFILE.otherProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="rounded-2xl border-2 border-[#462c17]/20 bg-white p-3.5 text-xs"
                >
                  <p className="font-bold text-[#462c17]">{proj.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#ff6a00]">{proj.stack}</p>
                  <p className="mt-1 text-[#595554]">{proj.summary[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                <GraduationCap className="h-5 w-5 text-[#fa4092]" />
                {locale === 'vi' ? 'Học vấn & Chứng chỉ' : 'Education & Certifications'}
              </h3>
              {AUTHOR_PROFILE.education.map((edu) => (
                <div
                  key={edu.school}
                  className="rounded-2xl border-2 border-[#462c17]/20 bg-[#fffaeb] p-3.5 text-xs"
                >
                  <div className="flex flex-wrap justify-between gap-1 font-bold text-[#462c17]">
                    <span>{edu.school}</span>
                    <span className="font-mono text-[#6d1233]">{edu.period}</span>
                  </div>
                  <p className="mt-0.5 font-semibold text-[#595554]">{edu.detail}</p>
                  <p className="mt-1 text-[#595554]">{edu.note[locale]}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                <Award className="h-5 w-5 text-[#00b67d]" />
                {locale === 'vi' ? 'Giải thưởng & Kỹ năng' : 'Achievements & Technical Skills'}
              </h3>
              <div className="space-y-2">
                {AUTHOR_PROFILE.achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl border border-[#462c17]/20 bg-[#f9e7f7]/70 px-3.5 py-2 text-xs"
                  >
                    <p className="font-bold text-[#6d1233]">{ach.title}</p>
                    <p className="text-[#595554]">{ach.detail}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-2 pt-2 sm:grid-cols-2">
                {Object.entries(AUTHOR_PROFILE.skills).map(([group, items]) => (
                  <div
                    key={group}
                    className="rounded-xl border border-[#462c17]/20 bg-white p-3 text-xs"
                  >
                    <p className="font-bold text-[#462c17]">{group}</p>
                    <p className="mt-1 text-[#595554]">{items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
