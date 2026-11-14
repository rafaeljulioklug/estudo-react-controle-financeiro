import {useState} from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from '@/components/ui/card'
import { Trash2 } from 'lucide-react'

type Gasto = {
    id: string
    nome: string
    valor: number
}

function App() {

    const [termo, setTermo] = useState('');
    const [valor, setValor] = useState('')
    const [listaGasto, setListaGasto] = useState<Gasto[]>([]);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        const novoGasto = { id: crypto.randomUUID(), nome: termo, valor: Number(valor) }
        e.preventDefault()
        setListaGasto([...listaGasto, novoGasto]);
        setTermo('');
        setValor('');
    }

    function removerGasto(id: string) {
        const newListaGasto = listaGasto.filter((g: Gasto) => g.id !== id);
        setListaGasto(newListaGasto);
    }

    return (
        <div className="mx-auto max-w-xl p-6">
            <h1 className="mb-6 text-2xl font-bold">Controle de Gastos</h1>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                    type="text"
                    placeholder="Descrição..."
                    value={termo}
                    onChange={(e) => setTermo(e.target.value)}
                />
                <Input
                    type="number"
                    step="0.01"
                    placeholder="Valor"
                    className="w-32"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                />
                <Button type="submit">Adicionar</Button>
            </form>

            <div className="mt-6 flex flex-col gap-2">
                {listaGasto.map((gasto) => (
                    <Card key={gasto.id}>
                        <CardContent className="flex items-center justify-between">
                            <span>{gasto.nome}</span>
                            <div className="flex items-center gap-2">
      <span className="font-medium">
        {gasto.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
      </span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removerGasto(gasto.id)}
                                    aria-label="Remover gasto"
                                >
                                    <Trash2 className="text-red-500" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="mt-4 flex justify-between font-medium">
                <span>Total: {listaGasto.reduce((soma, itemAtual) => soma + itemAtual.valor, 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                <span>Quantidade: {listaGasto.length}</span>
            </div>
        </div>
    )
}

export default App
