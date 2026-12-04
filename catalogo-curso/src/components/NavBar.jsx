import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

export default function NavBar({ secaoAtiva, onMudarSecao }) {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
            <Container>
                <Navbar.Brand
                    href="#catalogo"
                    onClick={(e) => {
                        e.preventDefault();
                        onMudarSecao("catalogo");
                    }}
                >
                    <i className="bi bi-mortarboard-fill me-2" aria-hidden="true"></i>
                    Catálogo de Cursos
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="menu-principal" />
                <Navbar.Collapse id="menu-principal">
                    <Nav className="ms-auto">
                        <Nav.Link
                            href="#catalogo"
                            active={secaoAtiva === "catalogo"}
                            onClick={(e) => {
                                e.preventDefault();
                                onMudarSecao("catalogo");
                            }}
                        >
                            Catálogo
                        </Nav.Link>
                        <Nav.Link
                            href="#inscritos"
                            active={secaoAtiva === "inscritos"}
                            onClick={(e) => {
                                e.preventDefault();
                                onMudarSecao("inscritos");
                            }}
                        >
                            Inscritos
                        </Nav.Link>
                        <Nav.Link
                            href="#matricula"
                            active={secaoAtiva === "matricula"}
                            onClick={(e) => {
                                e.preventDefault();
                                onMudarSecao("matricula");
                            }}
                        >
                            Matrícula
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}