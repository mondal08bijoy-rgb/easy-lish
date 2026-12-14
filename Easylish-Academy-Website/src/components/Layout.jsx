import { Link, NavLink } from 'react-router-dom'
export function Header(){
  return <header className="topbar"><div className="nav-wrap">
    <Link to="/" className="brand"><span className="brand-mark">E.</span><span>EASYLISH<small>ACADEMY BY HEM SIR</small></span></Link>
    <nav><NavLink to="/">Home</NavLink><NavLink to="/courses">Courses</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav>
    <Link className="nav-cta" to="/contact">Join a batch <span>↗</span></Link>
  </div></header>
}
export function Footer(){
 return <footer className="footer"><div className="footer-main"><div><Link to="/" className="brand"><span className="brand-mark">E.</span><span>EASYLISH<small>ACADEMY BY HEM SIR</small></span></Link><p className="muted footer-copy">A clearer path to confident English — from academic foundations to admission preparation.</p></div><div><b>Explore</b><Link to="/courses">Our courses</Link><Link to="/about">Meet HEM Sir</Link><Link to="/contact">Contact & location</Link></div><div><b>Get in touch</b><a href="tel:+8801712877958">+880 1712-877958</a><a href="https://wa.me/8801712877958" target="_blank">WhatsApp us ↗</a><a href="mailto:easylish0313@gmail.com">easylish0313@gmail.com</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Easylish Academy. All rights reserved.</span><span>Learn with purpose. Speak with confidence.</span></div></footer>
}
export function Shell({children}){return <><Header/>{children}<Footer/><a className="float-wa" href="https://wa.me/8801712877958" target="_blank" aria-label="WhatsApp">✆</a></>}
