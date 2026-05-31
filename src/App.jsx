import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomPlayer from './components/BottomPlayer.jsx'
import Header from './components/Header.jsx'
import MobileNav from './components/MobileNav.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { LibraryProvider } from './context/LibraryContext.jsx'
import { PlayerProvider } from './context/PlayerContext.jsx'
import Admin from './pages/Admin.jsx'
import ArtistProfile from './pages/ArtistProfile.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import Explore from './pages/Explore.jsx'
import Home from './pages/Home.jsx'
import Library from './pages/Library.jsx'
import Login from './pages/Login.jsx'
import PlaylistPage from './pages/PlaylistPage.jsx'
import Profile from './pages/Profile.jsx'
import Signup from './pages/Signup.jsx'
import SongDetail from './pages/SongDetail.jsx'
import Upload from './pages/Upload.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LibraryProvider>
          <PlayerProvider>
            <div className="min-h-screen bg-[#080706] text-stone-100">
              <Header />
              <main className="mx-auto w-full max-w-[1480px] px-4 pb-72 pt-4 sm:px-6 lg:px-8 lg:pb-44">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/category/:category" element={<CategoryPage />} />
                  <Route path="/song/:songId" element={<SongDetail />} />
                  <Route path="/artist/:artistName" element={<ArtistProfile />} />
                  <Route path="/upload" element={<Upload />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/playlist/:playlistId" element={<PlaylistPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <MobileNav />
              <BottomPlayer />
            </div>
          </PlayerProvider>
        </LibraryProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
