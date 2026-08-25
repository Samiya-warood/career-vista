import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import RequireAuth from './components/RequireAuth/RequireAuth'
import { ToastProvider } from './components/Toast/Toast'
import { UserProvider } from './context/UserContext'
import { BookmarkProvider } from './context/BookmarkContext'
import { RecentlyViewedProvider } from './context/RecentlyViewedContext'
import { ThemeProvider } from './context/ThemeContext'

import Auth from './pages/Auth/Auth'
import Home from './pages/Home/Home'
import CareerBank from './pages/CareerBank/CareerBank'
import CareerDetails from './pages/CareerDetails/CareerDetails'
import CareerQuiz from './pages/CareerQuiz/CareerQuiz'
import QuizResultPage from './pages/QuizResult/QuizResult'
import StreamSelector from './pages/StreamSelector/StreamSelector'
import CVGuidance from './pages/CVGuidance/CVGuidance'
import InterviewPreparation from './pages/InterviewPreparation/InterviewPreparation'
import Videos from './pages/Videos/Videos'
import Podcasts from './pages/Podcasts/Podcasts'
import SuccessStories from './pages/SuccessStories/SuccessStories'
import Resources from './pages/Resources/Resources'
import AdmissionCoaching from './pages/AdmissionCoaching/AdmissionCoaching'
import Bookmarks from './pages/Bookmarks/Bookmarks'
import Profile from './pages/Profile/Profile'
import Feedback from './pages/Feedback/Feedback'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import NotFound from './pages/NotFound/NotFound'

import './App.css'

function CardReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    )

    let queued = false
    function scan() {
      queued = false
      document.querySelectorAll('.card:not(.reveal), .stat-card:not(.reveal)').forEach((el) => {
        el.classList.add('reveal')
        io.observe(el)
      })
    }
    function schedule() {
      if (queued) return
      queued = true
      requestAnimationFrame(scan)
    }

    scan()
    const mo = new MutationObserver(schedule)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  return null
}

function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, search])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
      <BookmarkProvider>
        <RecentlyViewedProvider>
          <ToastProvider>
            <div className="app-shell">
              <ScrollToTop />
              <CardReveal />
              <Routes>
                <Route path="/login" element={<Auth />} />

                <Route element={<RequireAuth />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/career-bank" element={<CareerBank />} />
                  <Route path="/career/:id" element={<CareerDetails />} />
                  <Route path="/career-quiz" element={<CareerQuiz />} />
                  <Route path="/quiz-result" element={<QuizResultPage />} />
                  <Route path="/stream-selector" element={<StreamSelector />} />
                  <Route path="/cv-guidance" element={<CVGuidance />} />
                  <Route path="/interview-preparation" element={<InterviewPreparation />} />
                  <Route path="/videos" element={<Videos />} />
                  <Route path="/podcasts" element={<Podcasts />} />
                  <Route path="/success-stories" element={<SuccessStories />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/admission-coaching" element={<AdmissionCoaching />} />
                  <Route path="/bookmarks" element={<Bookmarks />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </div>
          </ToastProvider>
        </RecentlyViewedProvider>
      </BookmarkProvider>
      </UserProvider>
    </ThemeProvider>
  )
}
