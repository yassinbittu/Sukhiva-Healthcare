import { Reveal, Photo } from './Common';
export default function CaregiverCard({ c }) {
  return (
    <Reveal className="fill"><article className="card person">
      <Photo name={c.photo} alt={`${c.designation} profile photo`} ratio="1/1" className="avatar" />
      <span className="tag">PLACEHOLDER PROFILE</span>
      <h3>{c.name}</h3><p><b>{c.designation}</b></p>
      <dl><div><dt>Qualification</dt><dd>{c.qualification}</dd></div><div><dt>Experience</dt><dd>{c.experience}</dd></div></dl>
    </article></Reveal>
  );
}
