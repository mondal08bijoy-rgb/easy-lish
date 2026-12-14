import { Link } from 'react-router-dom'
import { courses } from '../data'
export function CourseCards({limit}){
 const items=limit?courses.slice(0,limit):courses
 return <div className="course-grid">{items.map((c,i)=><article className={`course-card glass ${c.color}`} key={c.id}><div className="course-top"><span className="course-icon">{['Aa','01','↗','✎','◎','✦'][i]}</span><span className="pill">{c.category}</span></div><p className="eyebrow">{c.tag}</p><h3>{c.title}</h3><p className="muted">{c.desc}</p><ul>{c.points.map(p=><li key={p}>{p}</li>)}</ul><Link className="text-link" to="/contact">Enquire about this batch <span>↗</span></Link></article>)}</div>
}
export function CTA({title='Ready to take your next step?',desc='Tell us your class, current level and learning goal. The academy team can help you find the right batch.'}){return <section className="cta glass"><div><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>{title}</h2><p className="muted">{desc}</p></div><Link className="button button-light" to="/contact">Talk to the academy <span>↗</span></Link></section>}
