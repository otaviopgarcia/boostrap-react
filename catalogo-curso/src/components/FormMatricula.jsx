import { useEffect, useState } from "react";

export default function FormMatricula({ cursos, cursoSelecionado, onEnviar }) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [curso, setCurso] = useState(cursoSelecionado || "");
    const [erros, setErros] = useState({});
    const [ok, setOk] = useState(false);

    useEffect(() => {
        if (cursoSelecionado) {
            setCurso(cursoSelecionado);
        }
    }, [cursoSelecionado]);

    function validar() {
        const novos = {};
        if (nome.trim().length < 3) novos.nome = "Nome deve ter no mínimo 3 caracteres.";
        if (!email.includes("@")) novos.email = "Informe um e-mail válido com @.";
        if (!curso) novos.curso = "Selecione um curso.";
        return novos;
    }

    function handleSubmit(e) {
        e.preventDefault();
        const novos = validar();
        setErros(novos);

        if (Object.keys(novos).length > 0) {
            setOk(false);
            return;
        }

        onEnviar({
            id: Date.now(),
            nome: nome.trim(),
            email: email.trim(),
            curso,
            nota: null,
        });

        setNome("");
        setEmail("");
        setCurso("");
        setOk(true);
    }

    return (
        <section id="matricula" className="mb-5">
            <h2 className="h4 mb-3">Formulário de Inscrição</h2>

            {ok && (
                <div className="alert alert-success d-flex align-items-center gap-2" role="alert">
                    <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                    <span>Matrícula realizada com sucesso!</span>
                </div>
            )}

            <form className="row g-3" onSubmit={handleSubmit} noValidate>
                <div className="col-12 col-md-6">
                    <label htmlFor="nome" className="form-label">
                        Nome completo
                    </label>
                    <input
                        id="nome"
                        name="nome"
                        type="text"
                        className={`form-control ${erros.nome ? "is-invalid" : ""}`}
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Ex.: Maria Oliveira"
                    />
                    <div className="invalid-feedback">{erros.nome}</div>
                </div>

                <div className="col-12 col-md-6">
                    <label htmlFor="email" className="form-label">
                        E-mail
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-control ${erros.email ? "is-invalid" : ""}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                    />
                    <div className="invalid-feedback">{erros.email}</div>
                </div>

                <div className="col-12 col-md-6">
                    <label htmlFor="curso" className="form-label">
                        Curso
                    </label>
                    <select
                        id="curso"
                        name="curso"
                        className={`form-select ${erros.curso ? "is-invalid" : ""}`}
                        value={curso}
                        onChange={(e) => setCurso(e.target.value)}
                    >
                        <option value="">Selecione...</option>
                        {cursos.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.id} — {c.nome}
                            </option>
                        ))}
                    </select>
                    <div className="invalid-feedback">{erros.curso}</div>
                </div>

                <div className="col-12">
                    <button type="submit" className="btn btn-primary d-inline-flex align-items-center gap-2">
                        <i className="bi bi-send" aria-hidden="true"></i>
                        <span>Enviar matrícula</span>
                    </button>
                </div>
            </form>
        </section>
    );
}