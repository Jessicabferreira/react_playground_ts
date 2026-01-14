import { useEffect, useState } from "react";

function Tarefa() {
// Variaveis de Estado
   const [logado, setLogado] = useState(false);
   const [tarefa, setTarefa] = useState('');

   
    useEffect(() => {

        if (logado == true) {
            setTarefa('Carregando Feed');
        }

    }, [logado]); // No Array, observa as alterações nas variaveis de estado

   return (
        <div>
            <h2>Faça o seu login</h2>
            <h3>{tarefa}</h3>
            <p>Conclua o seu Login</p>
            <button onClick={() => setLogado(true)}>Logar</button>
        </div>
    )
}

export default Tarefa