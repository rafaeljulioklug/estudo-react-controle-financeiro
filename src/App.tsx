import {useState} from "react";

type Gasto = {
    nome: string
    valor: number
}

function App() {

    const [termo, setTermo] = useState('');
    const [valor, setValor] = useState('')
    const [listaGasto, setListaGasto] = useState<Gasto[]>([]);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        const novoGasto = { nome: termo, valor: Number(valor) }
        e.preventDefault()
        setListaGasto([...listaGasto, novoGasto]);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Buscar gasto..."
                    value={termo}
                    onChange={(e) => setTermo(e.target.value)}
                />
                <input
                    type="number"
                    step="0.01"
                    placeholder="Valor..."
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                />
                <button type="submit">Adicionar</button>
            </form>
            // Trocar key de index por um index próprio depois que colocarmos a função de remover.
            {listaGasto.map((gasto: Gasto, index: number) => (
                <li key={index}>{gasto.nome}, R${gasto.valor}</li>
            ))}
        </>
    )
}

export default App
