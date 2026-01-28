import "./index.css";
import resumePdf from "./data/Resume_nesh.pdf";
import resume from "./data/resume.json";

function Section({ title, children }) {
  return (
    <section className="py-6">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="text-gray-700">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto p-6">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <header className="p-8 border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold">{resume.basics.name}</h1>
                <p className="text-sm text-gray-600 mt-1">
                  {resume.basics.label}
                </p>
                <div className="text-sm text-gray-500 mt-1">
                  {resume.basics.location}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-indigo-600 text-white text-sm"
                >
                  Download PDF
                </a>

                {resume.basics.profiles && (
                  <div className="space-x-3 text-sm">
                    {resume.basics.profiles.map((p) => (
                      <a
                        key={p.network}
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-600"
                      >
                        {p.network}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="p-8">
            <Section title="Professional Summary">
              <p className="whitespace-pre-line">{resume.summary}</p>
            </Section>

            <Section title="Skills">
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 bg-gray-100 rounded text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Section>

            <Section title="Work Experience">
              <div className="space-y-6">
                {resume.experience.map((job, idx) => (
                  <article key={idx} className="p-4 border rounded">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2">
                      <div>
                        <h3 className="font-medium text-lg">
                          {job.position} — {job.company}
                        </h3>
                        <div className="text-sm text-gray-500">
                          {job.location || ""}
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {job.startDate} — {job.endDate || "Present"}
                      </div>
                    </div>
                    {job.summary && (
                      <p className="mt-2 text-gray-700 text-sm">
                        {job.summary}
                      </p>
                    )}
                    {job.highlights && (
                      <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                        {job.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </Section>

            <Section title="Education">
              <div className="space-y-4">
                {resume.education.map((e, i) => (
                  <div key={i} className="p-3 border rounded">
                    <div className="flex justify-between items-baseline">
                      <strong>{e.institution}</strong>
                      <span className="text-sm text-gray-500">
                        {e.startDate} — {e.endDate}
                      </span>
                    </div>
                    <div className="text-sm text-gray-700">
                      {e.studyType} — {e.area}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Projects">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resume.projects.map((p, i) => (
                  <article key={i} className="p-4 border rounded">
                    <h4 className="font-medium">{p.name}</h4>
                    <p className="text-sm text-gray-700">{p.description}</p>
                    {p.url && (
                      <a
                        className="text-indigo-600 text-sm"
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </Section>

            {resume.certifications && resume.certifications.length > 0 && (
              <Section title="Certifications">
                <ul className="list-disc ml-5 text-sm text-gray-700">
                  {resume.certifications.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="Contact">
              <div className="text-sm text-gray-700">
                <div>
                  Email:{" "}
                  {resume.basics.email ? (
                    <a
                      className="text-indigo-600"
                      href={`mailto:${resume.basics.email}`}
                    >
                      {resume.basics.email}
                    </a>
                  ) : (
                    "—"
                  )}
                </div>
                {resume.basics.phone && <div>Phone: {resume.basics.phone}</div>}
                {resume.basics.website && (
                  <div>
                    Website:{" "}
                    <a
                      className="text-indigo-600"
                      href={resume.basics.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {resume.basics.website}
                    </a>
                  </div>
                )}
              </div>
            </Section>
          </main>

          <footer className="p-6 border-t text-sm text-gray-500">
            <div className="flex items-center justify-between">
              <span>
                © {new Date().getFullYear()} {resume.basics.name}
              </span>
              <div className="space-x-3">
                {resume.basics.profiles &&
                  resume.basics.profiles.map((p) => (
                    <a
                      key={p.network}
                      href={p.url}
                      className="text-indigo-600"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.network}
                    </a>
                  ))}
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
