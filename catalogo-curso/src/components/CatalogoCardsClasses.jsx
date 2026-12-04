export default function CatalogoCardsClasses({ cursos, onSelecionarCurso }) {
    return (
        <div className="row g-4">
            {cursos.map((curso) => (
                <div className="col-12 col-md-6 col-lg-3" key={curso.id}>
                    <div className="card h-100 shadow-sm">
                        <div className="card-body d-flex flex-column">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="badge text-bg-secondary">{curso.id}</span>
                                <small className="text-body-secondary">{curso.carga} h</small>
                            </div>
                            <h5 className="card-title">{curso.nome}</h5>
                            <p className="card-text flex-grow-1">{curso.descricao}</p>
                            <button
                                type="button"
                                className="btn btn-primary w-100 mt-3"
                                onClick={() => onSelecionarCurso(curso.id)}
                            >
                                Inscrever-se
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}