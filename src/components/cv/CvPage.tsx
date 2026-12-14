import { Hobbies } from '../../game/Hobbies'
import { education, jobs, languages, profile, skills } from './cvData'
import { Entry } from './Entry'
import { Header } from './Header'
import { RichText } from './RichText'
import { Section } from './Section'

export function CvPage() {
  return (
    <div className="min-h-screen bg-white font-sans leading-relaxed text-body">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-20">
        <Section title="Profile">
          <p>
            <RichText text={profile} />
          </p>
        </Section>

        <Section title="Work Experience">
          <ul className="space-y-8">
            {jobs.map((job) => (
              <Entry key={job.company} logo={job.logo}>
                <h3 className="text-lg font-bold text-ink">
                  {job.company} <span className="text-base font-normal">({job.dates})</span>
                </h3>
                <p className="text-sm font-semibold text-ink">{job.role}</p>
                {job.context && (
                  <p className="mt-1 text-sm text-muted italic">
                    <RichText text={job.context} />
                  </p>
                )}
                {job.duties && (
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                    {job.duties.map((duty) => (
                      <li key={duty}>
                        <RichText text={duty} />
                      </li>
                    ))}
                  </ul>
                )}
                {job.results && (
                  <>
                    <p className="mt-3 text-sm text-muted">Key results:</p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-sm">
                      {job.results.map((result) => (
                        <li key={result.title}>
                          <span className="font-semibold text-ink">{result.title}:</span>{' '}
                          <RichText text={result.text} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Entry>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <ul className="space-y-6">
            {education.map((item) => (
              <Entry key={item.degree} logo={item.logo}>
                <h3 className="font-bold text-ink">
                  {item.school} <span className="font-normal">({item.dates})</span>
                </h3>
                <p>
                  <RichText text={item.degree} />
                </p>
                {item.grade && <p className="text-sm">{item.grade}</p>}
                <p className="text-sm text-muted">Key subjects: {item.subjects}</p>
              </Entry>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <ul className="list-disc space-y-2 pl-4 text-sm">
            {skills.map((skill) => (
              <li key={skill.label}>
                <span className="font-semibold text-ink">{skill.label}:</span> {skill.text}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Languages">
          <ul className="grid list-disc grid-cols-2 gap-x-8 gap-y-1 pl-4 text-sm">
            {languages.map((language) => (
              <li key={language.name}>
                {language.name} – {language.level}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="hobbies" title="Hobbies">
          <Hobbies />
        </Section>
      </main>
    </div>
  )
}
