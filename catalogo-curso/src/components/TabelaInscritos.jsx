import { useState } from "react";

export default function TabelaInscritos({ inscritos }) {
    const [busca, setBusca] = useState("");

    const filtrados = inscritos.filter((aluno) =>
        aluno.nome.toLowerCase().includes(busca.trim().toLowerCase())
    );

    return (
        <section id="inscritos" className="mb-5">
            <div className="row g-3 align-items-end mb-3">
                <div className="col-12 col-md-6">
                    <h2 className="h4 mb-0">Inscritos e Notas ({filtrados.length})</h2>
                </div>
                <div className="col-12 col-md-6">
                    <label htmlFor="busca-aluno" className="form-label">
                        Filtrar por nome
                    </label>
                    <input
                        id="busca-aluno"
                        type="search"
                        className="form-control"
                        placeholder="Digite o nome do aluno..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>
            </div>

            {filtrados.length === 0 ? (
                <div className="alert alert-warning mb-0" role="status">
                    Nenhum aluno encontrado para "{busca}".
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>Aluno</th>
                                <th>E-mail</th>
                                <th>Curso</th>
                                <th className="text-end">Nota</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtrados.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td>{aluno.nome}</td>
                                    <td>{aluno.email}</td>
                                    <td>{aluno.curso}</td>
                                    <td className="text-end">
                                        {aluno.nota === null ? (
                                            <span className="badge text-bg-secondary">Pendente</span>
                                        ) : aluno.nota < 6 ? (
                                            <span className="badge text-bg-danger">{aluno.nota.toFixed(1)}</span>
                                        ) : (
                                            <span className="badge text-bg-success">{aluno.nota.toFixed(1)}</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}