import { Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"
import MovieDetailsPage from "./pages/MovieDetailsPage.tsx"
import WatchlistPage from "./pages/WatchlistPage.tsx"
import SearchPage from "./pages/SearchPage.tsx"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Route>
    </Routes>
  )
}

export default App
