import React from "react";
import Atividade from './Atividade';

export default function AtividadeLista(propriedade) {
    return (
        <div className='mt-3'>
            {propriedade.atividades.map(atividade => (
                <Atividade
                    key={atividade.id}
                    atividade={atividade}
                    deletarAtividade={propriedade.deletarAtividade}
                    pegarAtividade={propriedade.pegarAtividade}
                />
            ))}

        </div >
    )
}