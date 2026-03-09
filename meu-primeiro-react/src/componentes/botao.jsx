import { useState } from 'react';

function Botao () {
    const [contador, setContador] = useState(0);

    return (
        <>
            <p>Valor: {contador}</p>
            <button onClick={() => setContador(contador + 1)}>AUMENTAR!</button>
            <button onClick={() => setContador(contador - 1)}>DIMINUIR!</button>
            <button onClick={() => setContador(0)}>REINICIAR!</button>
        </>
    );
}

export default Botao;
