import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import BottomNavigation from '../BottomNavigation/BottomNavigation'
import { useUser } from '../../context/UserContext'

export default function RequireAuth() {
  const { isSignedIn } = useUser()
  const location = useLocation()

  if (!isSignedIn) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="app-main" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
      <BottomNavigation />
    </>
  )
}
