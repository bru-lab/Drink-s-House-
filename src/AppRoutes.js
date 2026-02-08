import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"
import Header from "./components/Header"
import Footer from "./components/Footer"
import FavoriteContextProvider from "./context/useFavorites"

const AppRoutes = () => {

    return (
      <BrowserRouter>
        <Header/>
        <FavoriteContextProvider>
          <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/favorites" element={<Favorites/>}/>
          </Routes>
        </FavoriteContextProvider>
        <Footer/>
      </BrowserRouter>
    )
}

export default AppRoutes





