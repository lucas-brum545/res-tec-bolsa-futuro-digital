import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import SearchIcon from '@mui/icons-material/Search';
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from '@mui/material';
import Tabela from './Tabela';
import { useEffect, useState } from 'react';
import api from '../../services/api'
import DialogProdutos from './DialogProdutos';
import AddIcon from '@mui/icons-material/Add';

export default function Produtos(){
    const [exibirDialog, setExibirDialog] = useState(false)
    const [mensagem, setMensagem] = useState('')
    const [produtoParaEditar, setProdutoParaEditar] = useState(null)
    const [produtos, setProdutos] = useState([])
    const [pesquisa, setPesquisa] = useState('')
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)

    async function buscarProdutos() {
        let params = {
            _page:pagina,
            _per_page:10
        }

        if(pesquisa){
            params["nome:contains"]=pesquisa
        }

        let retorno = await api.get("/produtos/", {params: params})
        let paginaEProdutos = retorno.data
        let produtosBanco = paginaEProdutos.data
        let paginas = paginaEProdutos.pages

        setTotalPaginas(paginas)
        setProdutos(produtosBanco)
    }

    useEffect(() => {
        buscarProdutos();
    }, [pagina, pesquisa]);

    async function enviar(produto) {
        try {
            if (produtoParaEditar) {
                await api.put(`/produtos/${produtoParaEditar.id}`, produto);
                setProdutoParaEditar(null)
                setMensagem(`Produto de ID ${produtoParaEditar.id} editado com sucesso!`)
            }
            else {
                await api.post('/produtos', produto);
                setMensagem('Produto adicionado com sucesso!')
            }
            setExibirDialog(false);
            setProdutoParaEditar(null);
            buscarProdutos();
        }
        catch (error) {
            console.error('Erro ao salvar produto:', error);
        }
    }

    function editar(produto){
        setProdutoParaEditar(produto);
        setExibirDialog(true);
    }

    async function deletar(produto){
        try {
            await api.delete(`/produtos/${produto.id}`);
            buscarProdutos();
        }
        catch (error) {
            console.error('Erro ao deletar produto:', error);
        }
    }

    function enviarPesquisa(formData){
        setPesquisa(formData.get('pesquisa'))
        setPagina(1)
    }

    function mudarPagina(novaPagina){
        setPagina(novaPagina)
    }

    return (
        <>
            <form action={enviarPesquisa}>
                <TextField sx={{ width: '500px' }}
                    label='Pesquisar produto pelo nome'
                    name='pesquisa'
                    id='pesquisa'
                    variant='outlined'
                    slotProps={
                        {
                            input: {
                                endAdornment: <InputAdornment position='end'>
                                    <IconButton type='submit'>
                                        <SearchIcon></SearchIcon>
                                    </IconButton>
                                </InputAdornment>
                            }
                        }
                    }
                />
            </form>
            {exibirDialog && (<DialogProdutos produto={produtoParaEditar}
                onEnviar={enviar}
                onFechar={() => { setExibirDialog(false); setProdutoParaEditar(null); }} />)}
            <h1><StorefrontRoundedIcon sx={{ paddingRight: '7px' }} />Gerenciamento de produtos</h1>
            <Stack direction="row" spacing={2} sx={{ marginBottom: '10px' }}>
                <Button color='primary' variant='contained' sx={{ fontWeight: 'bold' }} onClick={() => { setProdutoParaEditar(null); setExibirDialog(true); }}><AddIcon />  Novo Produto</Button>
            </Stack>
            <Tabela
                onMudarPagina={mudarPagina}
                produtos={produtos}
                onEditar={editar}
                onDeletar={deletar}
                pagina={pagina}
                totalPaginas={totalPaginas}
            />
            {mensagem && <Alert severity='success' variant='filled'>
                {mensagem}
            </Alert>}
        </>
    )
}