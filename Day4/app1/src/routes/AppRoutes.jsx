import { Route, Routes } from "react-router"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import EventDetails from "../components/EventDetails"

const AppRoutes = () =>{
    return(
        <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/about" element={<AboutPage/>} />
            <Route path="/events/:eventId" element={<EventDetails />}/>
        </Routes>
    )
}

export default AppRoutes;