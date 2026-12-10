import Container from "react-bootstrap/esm/Container";
import AppFooter from "./AppFooter";
import AppNavBar from "./AppNavBar";


function Layout({children}) {
    return ( 
        <div className="d-flex flex-column min-vh-100">
            <AppNavBar/>
            <Container className="flex-grow-1 my-4">
                {children}
            </Container>
            <AppFooter/>
        </div>
     );
}

export default Layout;