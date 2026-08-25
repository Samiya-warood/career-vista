import { Link } from 'react-router-dom'
import { Compass, ArrowLeft, Search, ClipboardList } from 'lucide-react'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="notfound page-shell">
      <div className="container container-narrow">
        <div className="notfound-inner">
          <span className="notfound-mark" aria-hidden="true">
            <Compass size={34} strokeWidth={1.7} />
          </span>

          <span className="notfound-code">404</span>
          <h1>This Career Path Doesn&rsquo;t Exist</h1>
          <p>The page you are looking for may have moved, been renamed, or never existed in the first place.</p>

          <div className="notfound-actions">
            <Link to="/" className="btn btn-primary btn-lg">
              <ArrowLeft size={17} />
              Back to Career Vista
            </Link>
            <Link to="/career-bank" className="btn btn-secondary btn-lg">
              <Search size={17} />
              Browse Careers
            </Link>
          </div>

          <div className="notfound-suggestions">
            <span>Popular destinations</span>
            <div className="chip-row">
              <Link to="/career-bank" className="chip">
                Career Bank
              </Link>
              <Link to="/career-quiz" className="chip">
                <ClipboardList size={14} />
                Career Quiz
              </Link>
              <Link to="/resources" className="chip">
                Resources
              </Link>
              <Link to="/videos" className="chip">
                Videos
              </Link>
              <Link to="/success-stories" className="chip">
                Success Stories
              </Link>
              <Link to="/contact" className="chip">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
