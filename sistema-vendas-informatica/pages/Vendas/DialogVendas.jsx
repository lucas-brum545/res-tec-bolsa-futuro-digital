import { Autocomplete, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import api from "../../services/api";

export default function DialogVendas(props) {
    const [clientes, setClientes] = useState([])
    const [produtos, setProdutos] = useState([])
    const [clienteVenda, setClienteVenda] = useState(null)
    const [produtoSelecionado, setProdutoSelecionado] = useState(null)
    const [quantidadeProduto, setQuantidadeProduto] = useState(1)
    const [produtosVenda, setProdutosVenda] = useState([]) // lista de { produto, quantidade }

    // carregar clientes para venda
    useEffect(() => {
        async function carregarClientes() {
            let retorno = await api.get("/clientes/")
            // json-server pode retornar array direto ou objeto paginado { data: [...] }
            let dados = retorno.data
            setClientes(Array.isArray(dados) ? dados : (dados.data ?? []))
        }
        carregarClientes()
    }, [])

    // carregar produtos para venda
    useEffect(() => {
        async function carregarProdutos() {
            let retorno = await api.get("/produtos/")
            let dados = retorno.data
            setProdutos(Array.isArray(dados) ? dados : (dados.data ?? []))
        }
        carregarProdutos()
    }, [])

    function adicionarProduto() {
        if (!produtoSelecionado) return
        // evita duplicatas: soma quantidade se produto já está na lista
        if(quantidadeProduto > produtoSelecionado.estoque){
            alert(`Quantidade solicitada (${quantidadeProduto}) é maior que o estoque disponível (${produtoSelecionado.estoque}) para o produto ${produtoSelecionado.nome}.`)
            return
        }
        const existe = produtosVenda.find(p => p.produto.id === produtoSelecionado.id)
        if (existe) {
            setProdutosVenda(produtosVenda.map(p =>
                p.produto.id === produtoSelecionado.id
                    ? { ...p, quantidade: p.quantidade + Number(quantidadeProduto) }
                    : p
            ))
        } else {
            setProdutosVenda([...produtosVenda, { produto: produtoSelecionado, quantidade: Number(quantidadeProduto) }])
        }
        setProdutoSelecionado(null)
        setQuantidadeProduto(1)
    }

    function removerProduto(id) {
        setProdutosVenda(produtosVenda.filter(p => p.produto.id !== id))
    }

    function calcularTotal() {
        return produtosVenda.reduce((acc, p) => acc + Number(p.produto.valor) * p.quantidade, 0)
    }

    function registrarVenda() {
        if (!clienteVenda || produtosVenda.length === 0) return
        const venda = {
            idCliente: clienteVenda.id,
            produtos: produtosVenda.map(p => ({
                idProduto: p.produto.id,
                quantidade: p.quantidade
            })),
            data: new Date().toISOString()
        }
        props.onEnviar(venda)
    }

    return (
        <Dialog open fullWidth maxWidth="sm"  sx={{minHeight:'800px'}}>
            <DialogTitle>Cadastrar Nova Venda</DialogTitle>
            <DialogContent>
                <Stack spacing={2} sx={{ mt: 2, minHeight:'500px' }}>
                    {/* Seleção de cliente */}
                    <Autocomplete
                        disablePortal
                        options={clientes}
                        getOptionLabel={(c) => `${c.nome} — CPF: ${c.cpf}`}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => <TextField {...params} label="Selecionar cliente" />}
                        value={clienteVenda}
                        onChange={(_, cliente) => setClienteVenda(cliente)}
                    />

                    {/* Seleção de produto + quantidade */}
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Autocomplete
                            disablePortal
                            options={produtos}
                            // colocar entre parenteses a quantidade de estoque disponível
                            getOptionLabel={(p) => `${p.nome} — R$ ${Number(p.valor).toFixed(2)} — Estoque: ${p.estoque}`}
                            isOptionEqualToValue={(option, value) => option.id === value.id}
                            renderInput={(params) => <TextField {...params} label="Selecionar produto" />}
                            value={produtoSelecionado}
                            onChange={(_, produto) => setProdutoSelecionado(produto)}
                            sx={{ flex: 1 }}
                        />
                        <TextField
                            label="Qtd"
                            type="number"
                            value={quantidadeProduto}
                            // garantir que a quantidade seja inferior ao estoque disponível do produto selecionado
                            slotProps={{ htmlInput: { min: 1, max: produtoSelecionado?.estoque } }}
                            onChange={(e) => setQuantidadeProduto(Math.max(1, Number(e.target.value)))}
                            sx={{ width: 80 }}
                        />
                        <Button variant="contained" onClick={adicionarProduto} disabled={!produtoSelecionado}>
                            Adicionar
                        </Button>
                    </Stack>

                    {/* Lista de produtos adicionados */}
                    {produtosVenda.length > 0 && (
                        <Stack spacing={1}>
                            {produtosVenda.map(({ produto, quantidade }) => (
                                <Stack key={produto.id} direction="row" justifyContent="space-between" alignItems="center"
                                    sx={{ px: 1, py: 0.5, bgcolor: 'grey.100', borderRadius: 1 }}>
                                    <span>{produto.nome}</span>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <span>Qtd: {quantidade}</span>
                                        <span>Valor Unitário: R$ {Number(produto.valor).toFixed(2)}</span>
                                        <span>Subtotal: R$ {(Number(produto.valor) * quantidade).toFixed(2)}</span>
                                        <IconButton size="small" color="warning" onClick={() => removerProduto(produto.id)}>
                                            <DeleteOutlineOutlinedIcon fontSize="small" />
                                        </IconButton>
                                    </Stack>
                                </Stack>
                            ))}
                            <Stack direction="row" justifyContent="flex-end" sx={{ fontWeight: 'bold', pt: 1 }}>
                                Total: R$ {calcularTotal().toFixed(2)}
                            </Stack>
                        </Stack>
                    )}
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={props.onFechar}>Cancelar</Button>
                <Button
                    variant="contained"
                    color="success"
                    onClick={registrarVenda}
                    disabled={!clienteVenda || produtosVenda.length === 0}
                    sx={{ fontWeight: 'bold' }}
                >
                    Registrar Venda
                </Button>
            </DialogActions>
        </Dialog>
    )
}
