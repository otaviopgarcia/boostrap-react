import { useState } from "react";
import NavBar from "./components/NavBar";
import GaleriaBlocos from "./components/GaleriaBlocos";
import CatalogoCardsClasses from "./components/CatalogoCardsClasses";
import CatalogoCardsRB from "./components/CatalogoCardsRB";
import TabelaInscritos from "./components/TabelaInscritos";
import FormMatricula from "./components/FormMatricula";
import {
  BLOCOS_GALERIA,
  CURSOS_INICIAIS,
  INSCRITOS_INICIAIS,
} from "./data/dadosIniciais";

export default function App() {
  const [secaoAtiva, setSecaoAtiva] = useState("catalogo");
  const [usarReactBootstrap, setUsarReactBootstrap] = useState(false);
  const [inscritos, setInscritos] = useState(INSCRITOS_INICIAIS);
  const [cursoSelecionado, setCursoSelecionado] = useState("");

  function handleSelecionarCurso(idCurso) {
    setCursoSelecionado(idCurso);
    setSecaoAtiva("matricula");
  }

  function handleNovaMatricula(novoInscrito) {
    setInscritos((listaAtual) => [...listaAtual, novoInscrito]);
  }

  return (
    <>
      <NavBar secaoAtiva={secaoAtiva} onMudarSecao={setSecaoAtiva} />

      <main className="container py-5">
        {secaoAtiva === "catalogo" && (
          <>
            <GaleriaBlocos blocos={BLOCOS_GALERIA} />

            <section id="catalogo" className="mb-5">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h1 className="h3 mb-0">Catálogo de Cursos</h1>
                <div className="btn-group" role="group" aria-label="Versão do componente de cards">
                  <button
                    type="button"
                    className={`btn btn-sm ${!usarReactBootstrap ? "btn-dark" : "btn-outline-dark"
                      }`}
                    onClick={() => setUsarReactBootstrap(false)}
                  >
                    Classes CSS
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${usarReactBootstrap ? "btn-dark" : "btn-outline-dark"
                      }`}
                    onClick={() => setUsarReactBootstrap(true)}
                  >
                    React-Bootstrap
                  </button>
                </div>
              </div>

              {usarReactBootstrap ? (
                <CatalogoCardsRB
                  cursos={CURSOS_INICIAIS}
                  onSelecionarCurso={handleSelecionarCurso}
                />
              ) : (
                <CatalogoCardsClasses
                  cursos={CURSOS_INICIAIS}
                  onSelecionarCurso={handleSelecionarCurso}
                />
              )}
            </section>
          </>
        )}

        {secaoAtiva === "inscritos" && <TabelaInscritos inscritos={inscritos} />}

        {secaoAtiva === "matricula" && (
          <FormMatricula
            cursos={CURSOS_INICIAIS}
            cursoSelecionado={cursoSelecionado}
            onEnviar={handleNovaMatricula}
          />
        )}
      </main>
    </>
  );
}