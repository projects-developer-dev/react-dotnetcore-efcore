import { useState, useEffect } from 'react'

const atividadeInicial = {
    id: 0,
    titulo: '',
    prioridade: 0,
    descricao: ''
}

export default function AtividadeForm(propriedades) {
    const [atividade, setAtividade] = useState(atividadeAtual());

    useEffect(() => {
        if (propriedades.atividadeSelecionada.id !== 0) {
            setAtividade(propriedades.atividadeSelecionada)
        }

    }, [propriedades.atividadeSelecionada]);

    const inputTextHandler = (event) => {
        const { name, value } = event.target;
        setAtividade({ ...atividade, [name]: value })
    }

    function atividadeAtual() {
        if (propriedades.atividadeSelecionada.id !== 0) {
            return propriedades.atividadeSelecionada;
        } else {
            return atividadeInicial;
        }
    }

    const handleCancelar = (event) => {
        event.preventDefault();
        propriedades.cancelarAtividade();
        setAtividade(atividadeInicial);
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        if (propriedades.atividadeSelecionada.id !== 0) {
            propriedades.atualizarAtividade(atividade);
        } else {
            propriedades.adicionarAtividade(atividade);
        }

        setAtividade(atividadeInicial);
    };

    return (
        <form className="row g-3" onSubmit={handleSubmit}>

            <div className="col-md-6">
                <label className="form-label">Titulo:</label>
                <input
                    name="titulo"
                    type="text"
                    className="form-control"
                    id="titulo"
                    onChange={inputTextHandler}
                    value={atividade.titulo}
                />
            </div>

            <div className="col-md-6">

                <label className="form-label">Prioridade</label>

                <select
                    id="prioridade"
                    className="form-select"
                    name="prioridade"
                    onChange={inputTextHandler}
                    value={atividade.prioridade}
                >
                    <option value="0">Selecionar...</option>
                    <option value="1">Baixo</option>
                    <option value="2">Normal</option>
                    <option value="3">Alta</option>
                </select>
            </div>

            <div className="col-md-12">
                <label className="form-label">Descrição:</label>
                <textarea
                    name="descricao"
                    className="form-control"
                    id="descricao"
                    onChange={inputTextHandler}
                    value={atividade.descricao}
                />
                <hr />
            </div>

            <div className='col-12 mt-0'>
                {
                    atividade.id === 0

                        ?

                        <button
                            className='btn btn-outline-secondary'
                            type='submit'
                        >
                            <i className='fas fa-plus me-2'></i>
                            Atividade
                        </button>

                        :

                        <>
                            <button
                                className='btn btn-outline-success me-2'
                                type='submit'
                            >
                                <i className='fas fa-plus me-2'></i>
                                Salvar
                            </button>

                            <button
                                className='btn btn-outline-warning'
                                onClick={handleCancelar}
                            >
                                <i className='fas fa-plus me-2'></i>
                                Cancelar
                            </button>

                        </>
                }

            </div>

        </form>
    )
}
