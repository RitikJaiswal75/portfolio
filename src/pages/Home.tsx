import { Button, Card, Cluster, Container, Section, Stat, StatGroup, Tabs, TabsContent, TabsList, TabsTrigger, TagList, Timeline, TimelineItem } from "@ritik/ui";
import { certifications, education, experience, highlights, profile, projects, recognition, skills } from "../content/profile";
import { Shell } from "../sections/Shell";

export function Home() {
  return (
    <Shell>
      <Container className="hero">
        <div className="hero__text">
          <div className="hero__id">
            <img src="/images/avatar.webp" alt="" width="64" height="64" />
            <p><strong>{profile.name}</strong><br />{profile.role}</p>
          </div>
          <h1 className="hero__headline">{profile.headline}</h1>
          <p className="hero__summary">{profile.summary}</p>
          <Cluster>
            <Button asChild><a href={`mailto:${profile.email}`}>Email me</a></Button>
            <Button asChild variant="secondary"><a href="/documents/resume.pdf" download="Ritik_Jaiswal_Resume.pdf">Download résumé</a></Button>
          </Cluster>
        </div>
        <img className="hero__portrait" src="/images/portrait.webp" alt={`Portrait of ${profile.name}`} width="720" height="960" />
      </Container>

      <Container className="highlights">
        <StatGroup>
          {highlights.map((h) => <Stat key={h.value} value={h.value} label={h.label} />)}
        </StatGroup>
      </Container>

      <Section id="experience" title="Experience" intro="Four years across enterprise risk software, streaming and security operations.">
        <Timeline>
          {experience.map((job) => (
            <TimelineItem key={job.title + job.org} title={job.title} org={job.org} period={job.period} current={"current" in job}>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </TimelineItem>
          ))}
        </Timeline>
      </Section>

      <Section id="projects" title="Projects" intro="Things I design, build and run on my own time.">
        <div className="projects">
          {projects.map((p) => (
            <Card key={p.name} className="project">
              <p className="project__kind">{p.kind}</p>
              <h3 className="project__name">{p.name}</h3>
              <p>{p.description}</p>
              <p className="muted">{p.detail}</p>
              <TagList label={`${p.name} stack`} items={p.stack} />
              <Cluster className="project__links">
                {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
              </Cluster>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <Tabs defaultValue={skills[0].id}>
          <TabsList aria-label="Skill areas">
            {skills.map((g) => <TabsTrigger key={g.id} value={g.id}>{g.label}</TabsTrigger>)}
          </TabsList>
          {skills.map((g) => (
            // forceMount keeps every list in the prerendered HTML for search engines.
            <TabsContent key={g.id} value={g.id} forceMount>
              <TagList label={g.label} items={g.items} />
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      <Section id="about" title="About">
        <div className="about">
          <div className="prose">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
          <img className="about__photo" src="/images/about.webp" alt={`${profile.name} in a dark striped shirt`} width="720" height="960" loading="lazy" />
        </div>
        <div className="gallery">
          <img src="/images/trek.webp" alt={`${profile.name} resting with a walking stick on a mountain trek`} width="640" height="800" loading="lazy" />
          <img src="/images/lake.webp" alt={`${profile.name} leaning on a wooden railing beside a lake and mountains`} width="640" height="800" loading="lazy" />
        </div>
      </Section>

      <Section id="recognition" title="Recognition">
        <ul className="rows">
          {recognition.map((r) => <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>)}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <h3 className="edu__school">{education.school}</h3>
        <p>{education.degree}, {education.period}. GPA {education.gpa}.</p>
        <h3 className="edu__certs">Certifications</h3>
        <ul className="plain">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </Section>
    </Shell>
  );
}
