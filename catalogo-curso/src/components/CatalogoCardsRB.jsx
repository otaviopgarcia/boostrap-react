import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

export default function CatalogoCardsRB({ cursos, onSelecionarCurso }) {
    return (
        <Row className="g-4">
            {cursos.map((curso) => (
                <Col xs={12} md={6} lg={3} key={curso.id}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body className="d-flex flex-column">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <Badge bg="secondary">{curso.id}</Badge>
                                <small className="text-body-secondary">{curso.carga} h</small>
                            </div>
                            <Card.Title>{curso.nome}</Card.Title>
                            <Card.Text className="flex-grow-1">{curso.descricao}</Card.Text>
                            <Button
                                variant="primary"
                                className="w-100 mt-3"
                                onClick={() => onSelecionarCurso(curso.id)}
                            >
                                Inscrever-se
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}