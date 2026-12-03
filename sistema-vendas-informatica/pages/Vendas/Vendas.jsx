import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import SearchIcon from '@mui/icons-material/Search';
import { useState, useEffect } from "react";
import DialogVendas from './DialogVendas';
import api from "../../services/api";
import Tabela from "./Tabela";
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, InputAdornment, Stack, TextField } from "@mui/material";

export default function Vendas(){
    const [vendas, setVendas] = useState([]);
    const [exibirDialog, setExibirDialog] = useState(false);
    const [vendaParaEditar, setVendaParaEditar] = useState(null);
    const [mensagem, setMensagem] = useState('');
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)

    async function buscarVendas() {
        let params = {
            _page: pagina,
            _per_page:10
        }

        let retorno = await api.get("/vendas/", {params: params})
        let paginaEVendas = retorno.data
        let paginas = paginaEVendas.pages

        setTotalPaginas(paginas)


        try {
            const retorno = await api.get('/vendas');
            let vendas = retorno.data;
            vendas = vendas.map(async venda=>{
                let retorno = await api.get(`/clientes/${venda.idCliente}`)
                let cliente = retorno.data
                venda.nomeCliente = cliente.nome
                // para cada id produto de venda.produtos resgatar seu nome
                venda.compras = []
                let somaVenda = 0
                for(let i=0; i<venda.produtos.length;i++){
                    retorno = await api.get(`/produtos/${venda.produtos[i].idProduto}`)
                    let produto = retorno.data
                    let compra = {
                            nomeProduto: produto.nome,
                            quantidadeCompra: venda.produtos[i].quantidade,
                            valorUnitarioProd: produto.valor,
                    }
                    // calcula o total de cada venda
                    somaVenda+=(compra.quantidadeCompra*compra.valorUnitarioProd)
                    venda.compras.push(compra)
                }
                venda.valorTotal = somaVenda

            return venda
            })
            vendas = await Promise.all(vendas)
            setVendas(vendas);
        } catch (error) {
            console.error('Erro ao buscar vendas:', error);
        }
    }

    useEffect(() => {
        buscarVendas();
    }, []);

    async function enviar(venda) {
        try {
            if (vendaParaEditar) {
                await api.put(`/vendas/${vendaParaEditar.id}`, venda);
                // atualizando o estoque dos produtos vendidos
                await Promise.all(venda.produtos.map(async produto=>{
                    let retorno = await api.get(`/produtos/${produto.idProduto}`)
                    let produtoBanco = retorno.data
                    produtoBanco.estoque -= produto.quantidade
                    await api.put(`/produtos/${produto.idProduto}`, produtoBanco)
                }))
                setVendaParaEditar(null)
                setMensagem(`Venda de ID ${vendaParaEditar.id} editada com sucesso!`)
            }
            else {
                await api.post('/vendas', venda);
                await Promise.all(venda.produtos.map(async produto=>{
                    let retorno = await api.get(`/produtos/${produto.idProduto}`)
                    let produtoBanco = retorno.data
                    produtoBanco.estoque -= produto.quantidade
                    await api.put(`/produtos/${produto.idProduto}`, produtoBanco)
                }))
                setMensagem('Venda cadastrada com sucesso!')
            }
            setExibirDialog(false);
            setVendaParaEditar(null);
            buscarVendas();
        } catch (error) {
            console.error('Erro ao salvar venda:', error);
        }
    }

    async function deletar(venda) {
        try {
            await api.delete(`/vendas/${venda.id}`);
            setMensagem('Venda deletada com sucesso!');
            buscarVendas();
        } catch (error) {
            console.error('Erro ao deletar venda:', error);
        }
    }

    function mudarPagina(novaPagina){
        setPagina(novaPagina)
    }
    
    return (
        <>
        {mensagem && <Alert severity="success" variant="filled">{mensagem}</Alert>}
        {exibirDialog && (<DialogVendas
            venda={vendaParaEditar}
            onEnviar={enviar}
            onFechar={()=>setExibirDialog(false)}
        />
        )}
        <h1><StorefrontRoundedIcon sx={{paddingRight: '7px'}}/>Gerenciamento de vendas</h1>
        <Stack direction="row" spacing={2} sx={{marginBottom: '10px'}}>
            <Button variant='contained' color='primary' onClick={()=>setExibirDialog(true)}>Efetuar Nova Venda</Button>
        </Stack>
        <Tabela
            vendas={vendas}
            onEditar={enviar}
            onDeletar={deletar}
            onMudarPagina={mudarPagina}
            pagina={pagina}
            totalPaginas={totalPaginas}
        />
        </>
    )
}