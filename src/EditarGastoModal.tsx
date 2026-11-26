import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Gasto {
    id: string;
    nome: string;
    valor: number;
    autor: string;
}

interface EditarGastoModalProps {
    gasto: Gasto;
    onSalvar: (id: string, nome: string, valor: number, autor: string) => void;
    autores: string[];
}

export function EditarGastoModal({ gasto, onSalvar, autores }: EditarGastoModalProps) {
    const [open, setOpen] = useState(false);
    const [nome, setNome] = useState(gasto.nome);
    const [valor, setValor] = useState(String(gasto.valor));
    const [autor, setAutor] = useState(gasto.autor);

    useEffect(() => {
        if (open) {
            setNome(gasto.nome);
            setValor(String(gasto.valor));
            setAutor(gasto.autor);
        }
    }, [open, gasto]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onSalvar(gasto.id, nome, Number(valor), autor);
        setOpen(false); // Fecha o popup após salvar
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            {/* Botão com o ícone de editar */}
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Editar gasto">
                    <Pencil className="h-4 w-4" />
                </Button>
            </DialogTrigger>

            {/* Conteúdo do Popup */}
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Editar Gasto</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="nome">Nome</Label>
                        <Input
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="valor">Valor (R$)</Label>
                        <Input
                            id="valor"
                            type="number"
                            step="0.01"
                            value={valor}
                            onChange={(e) => setValor(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="autor">Autor</Label>
                        <div className="space-y-2">
                            <Select value={autor} onValueChange={setAutor}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um autor" />
                                </SelectTrigger>

                                <SelectContent>
                                    {autores.map((nomeAutor) => (
                                        <SelectItem key={nomeAutor} value={nomeAutor}>
                                            {nomeAutor}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit">Salvar alterações</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
