import React from "react";

export default function Atividade(propriedade) {
    function prioridadeLabel(valor) {
        switch (valor) {
            case '1':
                return 'Baixa'
            case '2':
                return 'Normal'
            case '3':
                return 'Alta'
            default:
                return 'Não definido';
        }
    }

    function prioridadeStyle(valor, icone) {
        switch (valor) {
            case '1':
                return icone ? 'smile' : 'success'
            case '2':
                return icone ? 'meh' : 'dark'
            case '3':
                return icone ? 'frown' : 'warning'
            default:
                return 'Não definido';
        }
    }

    return (
        <div className={"card mb-2 shadow-sm border-" + prioridadeStyle(propriedade.atividade.prioridade)}>
            <div className="card-body" >

                <div className='d-flex justify-content-between'>
                    <h5 className='card-title'>
                        <span className='badge bg-secondary me-1'>{propriedade.atividade.id}</span>
                        - {propriedade.atividade.titulo}
                    </h5>
                    <h6>
                        Prioridade:
                        <span className={'ms-1 text-' + prioridadeStyle(propriedade.atividade.prioridade)}>
                            <i className={"me-1 far fa-" + prioridadeStyle(propriedade.atividade.prioridade, true)}></i>
                            {prioridadeLabel(propriedade.atividade.prioridade)}
                        </span>
                    </h6>
                </div>
                <p className="card-text">{propriedade.atividade.id} - {propriedade.atividade.descricao}</p>

                <div className='d-flex justify-content-end pt-2 m-0 border-top'>
                    <button className='btn btn-sm btn-outline-primary me-2'
                        onClick={() => propriedade.pegarAtividade(propriedade.atividade.id)}
                    >
                        <i className='fas fa-pen me-2'></i>
                        editar
                    </button>
                    <button className='btn btn-sm btn-outline-danger'
                        onClick={() => propriedade.deletarAtividade(propriedade.atividade.id)}>
                        <i className='fas fa-trash me-2'></i>
                        Deletar
                    </button>
                </div>
            </div>
        </div >
    )
}