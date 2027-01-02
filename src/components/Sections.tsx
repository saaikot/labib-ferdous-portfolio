const services = [['Web applications', 'Full features from interface to database with Next.js and Node.js.'], ['Frontend & UI', 'Responsive, accessible screens that match the design closely.'], ['Motion & interaction', 'Scroll and hover animation with GSAP that supports the content.']];
const steps = [['Understand', 'The problem, the users and what success looks like.'], ['Design', 'Layout and flow before writing code.'], ['Build', 'Small, typed, readable pieces with clear commits.'], ['Ship', 'Test, deploy and keep improving.']];

export function About({ skills }: { skills: string[] }) {
  return (<section className="py-24">
    <div className="spin" aria-hidden>✺</div>
    <h2 className="giant small up">About</h2>
    <p className="up max-w-2xl text-2xl">A developer from Dhaka who cares about how a product feels, not only whether it works.</p>
    <div className="my-16 grid gap-6 sm:grid-cols-3">{[[28, 'public repositories'], [4, 'featured projects'], [skills.length, 'tools in my kit']].map(([n, t]) => <div key={t} className="up stat"><b data-count>{n}</b><span>{t}</span></div>)}</div>
    <ul className="flex flex-wrap gap-3">{skills.map(s => <li key={s} className="chip up">{s}</li>)}</ul>
  </section>);
}
export function Services() {
  return (<section className="py-24"><h2 className="giant small up">What I do</h2>
    {services.map(([t, d], i) => <div key={t} className="row up"><span className="font-mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
  </section>);
}
export function Process() {
  return (<section className="py-24"><h2 className="giant small up">Process</h2>
    <div className="steps"><span className="rail"><i /></span>{steps.map(([t, d]) => <div key={t} className="up py-10"><h3 className="text-4xl">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}</div>
  </section>);
}
