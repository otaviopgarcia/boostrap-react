export default function GaleriaBlocos({ blocos }) {
    return (
        <section className="mb-5">
            <h2 className="h4 mb-3">Áreas de Formação</h2>
            <div className="row g-3">
                {blocos.map((bloco) => (
                    <div className="col-12 col-md-6 col-lg-4" key={bloco.id}>
                        <div className={`p-4 text-center fw-semibold rounded ${bloco.cor}`}>
                            {bloco.titulo}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}