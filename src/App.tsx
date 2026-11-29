import { useState, useEffect, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { EditarGastoModal } from "./EditarGastoModal";
import { categorias } from "@/constants/categorias";

type Gasto = {
    id: string;
    nome: string;
    valor: number;
    autor: string;
    categoriaId: string;
};

const autores = ["Rafael", "Alice"];

const STORAGE_KEY = "@controleDeGasto";

function App() {
    const [termo, setTermo] = useState("");
    const [valor, setValor] = useState("");
    const [listaGasto, setListaGasto] = useState<Gasto[]>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error("Erro ao ler gastos do localStorage:", error);
            return [];
        }
    });
    const [nomeAutor, setNomeAutor] = useState("");
    const [filtroAutor, setFiltroAutor] = useState("Todos");
    const [categoriaId, setCategoriaId] = useState("");

    const gastosFiltrados =
        filtroAutor === "Todos"
            ? listaGasto
            : listaGasto.filter((g) => g.autor === filtroAutor);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!nomeAutor) return;
        const novoGasto: Gasto = {
            id: crypto.randomUUID(),
            nome: termo,
            valor: Number(valor),
            autor: nomeAutor,
            categoriaId,
        };
        setListaGasto([...listaGasto, novoGasto]);
        setTermo("");
        setValor("");
        setNomeAutor("");
        setCategoriaId("");
    }

    function removerGasto(id: string) {
        const newListaGasto = listaGasto.filter((g: Gasto) => g.id !== id);
        setListaGasto(newListaGasto);
    }

    function editarGasto(
        id: string,
        nome: string,
        valor: number,
        autor: string,
        novoCategoriaId: string
    ) {
        setListaGasto((listaAnterior) =>
            listaAnterior.map((gasto) =>
                gasto.id === id
                    ? { ...gasto, nome, valor, autor, categoriaId: novoCategoriaId }
                    : gasto
            )
        );
    }

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(listaGasto));
        } catch (error) {
            console.error("Erro ao salvar gasto no localStorage:", error);
        }
    }, [listaGasto]);

    return (
        <div className="mx-auto max-w-xl p-6">
            <h1 className="mb-6 text-2xl font-bold">Controle de Gastos</h1>

            {/* Adicionar lançamento */}
            <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
                <Input
                    type="text"
                    placeholder="Descrição..."
                    className="min-w-40 flex-1"
                    value={termo}
                    onChange={(e) => setTermo(e.target.value)}
                />
                <Input
                    type="number"
                    step="0.01"
                    placeholder="Valor"
                    className="w-28 sm:w-36"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                />
                <Select value={nomeAutor} onValueChange={setNomeAutor}>
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Autor" />
                    </SelectTrigger>
                    <SelectContent>
                        {autores.map((autor) => (
                            <SelectItem key={autor} value={autor}>
                                {autor}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={categoriaId} onValueChange={setCategoriaId}>
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Categoria">
                            {categorias.find((c) => c.id === categoriaId)?.nome}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {categorias.map((categoria) => (
                            <SelectItem key={categoria.id} value={categoria.id}>
                                {categoria.nome}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Button type="submit">Adicionar</Button>
            </form>

            {/* Filtrar por autor */}
            <div className="mt-6">
                <Select value={filtroAutor} onValueChange={setFiltroAutor}>
                    <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filtrar por autor" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Todos">Todos</SelectItem>
                        {autores.map((autor) => (
                            <SelectItem key={autor} value={autor}>
                                {autor}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Lista de lançamentos */}
            <div className="mt-6 flex flex-col gap-2">
                {gastosFiltrados.map((gasto) => {
                    const categoria = categorias.find((c) => c.id === gasto.categoriaId);

                    return (
                        <Card key={gasto.id}>
                            <CardContent className="flex items-center justify-between">
                                <span>
                                    {gasto.nome}{" "}
                                    <span className="text-sm text-gray-500">
                                        ({gasto.autor})
                                    </span>
                                </span>
                                <div className="flex items-center gap-2">
                                    {categoria && (
                                        <span className="w-fit rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                                            {categoria.nome}
                                        </span>
                                    )}
                                    <span className="font-medium">
                                        {gasto.valor.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removerGasto(gasto.id)}
                                        aria-label="Remover gasto"
                                    >
                                        <Trash2 className="text-red-500" />
                                    </Button>

                                    <EditarGastoModal
                                        gasto={gasto}
                                        onSalvar={editarGasto}
                                        autores={autores}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="mt-4 flex justify-between font-medium">
                <span>
                    Total:{" "}
                    {gastosFiltrados
                        .reduce((soma, itemAtual) => soma + itemAtual.valor, 0)
                        .toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        })}
                </span>
                <span>Quantidade: {gastosFiltrados.length}</span>
            </div>
        </div>
    );
}

export default App;