import { Route, Routes } from "react-router"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import EventDetails from "../components/EventDetails"
import EventRegistrationForm from "../components/EventRegistrationForm"

const AppRoutes = () =>{
    return(
        <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/about" element={<AboutPage/>} />
            <Route path="/events/:eventId" element={<EventDetails />}/>
            <Route path="/events/register" element={<EventRegistrationForm/>} />
        </Routes>
    )
}

export default AppRoutes;