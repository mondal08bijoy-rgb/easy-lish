import {Routes,Route} from 'react-router-dom'
import {Shell} from './components/Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import About from './pages/About'
import Contact from './pages/Contact'
function NotFound(){return <main className="container page-hero"><h1>Page not found.</h1><a href="/">Return home ↗</a></main>}
export default function App(){return <Shell><Routes><Route path="/" element={<Home/>}/><Route path="/courses" element={<Courses/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Shell>}
