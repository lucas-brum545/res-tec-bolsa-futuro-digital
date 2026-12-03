import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import SearchIcon from '@mui/icons-material/Search';
import { useState, useEffect } from "react";
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import Tabela from "./Tabela";
import DialogClientes from "../Clientes/DialogClientes";
import api from "../../services/api";
import AddIcon from '@mui/icons-material/Add';

export default function Clientes(){
    const [clientes, setClientes] = useState([]);
    const [clienteParaEditar, setClienteParaEditar] = useState(null);
    const [exibirDialog, setExibirDialog] = useState(false);
    const [mensagem, setMensagem] = useState('')
    const [pesquisa, setPesquisa] = useState('')
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)

    const buscarClientes = async () => {
        let params = {
            _page: pagina,
            _per_page: 10
        }

        if(pesquisa){
            params["nome:contains"]=pesquisa
        }

        let retorno = await api.get("/clientes/", {params: params})
        let paginaEClientes = retorno.data
        let clientesBanco = paginaEClientes.data
        let paginas = paginaEClientes.pages
        setTotalPaginas(paginas)
        setClientes(clientesBanco)
    }

    

    useEffect(() => {
        buscarClientes();
    }, [pagina, pesquisa]);

    async function enviar(cliente) {
        try {
            if (clienteParaEditar) {
                await api.put(`/clientes/${clienteParaEditar.id}`, cliente);
                setClienteParaEditar(null)
                setMensagem('Cliente editado com sucesso!')
            }
            else {
                await api.post('/clientes', cliente);
                setMensagem('Cliente cadastrado com sucesso!')
            }
            setExibirDialog(false);
            setClienteParaEditar(null);
            buscarClientes();
        }
        catch (error) {
            console.error('Erro ao salvar cliente:', error);
        }
    }

    function editar(cliente) {
        setClienteParaEditar(cliente);
        setExibirDialog(true);
    }

    async function deletar(cliente) {
        try {
            await api.delete(`/clientes/${cliente.id}`);
            setMensagem('Cliente excluído com sucesso!');
            buscarClientes();
        }
        catch (error) {
            console.error('Erro ao deletar cliente:', error);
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
                            label='Pesquisar cliente pelo nome'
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
        {exibirDialog && (<DialogClientes cliente={clienteParaEditar}
        onEnviar={enviar}
        onFechar={() => { setExibirDialog(false); setClienteParaEditar(null); }} />)}
        <h1><GroupsRoundedIcon sx={{paddingRight: '7px'}}/>Gerenciamento de clientes</h1>
        <Stack direction="row" spacing={2} sx={{marginBottom: '10px'}}>
            <Button variant="contained" color="primary" sx={{fontWeight:'bold'}} onClick={() => { setClienteParaEditar(null); setExibirDialog(true); }}><AddIcon/>  Novo Cliente</Button>
        </Stack>
        {mensagem && <Alert severity="success" variant="filled">{mensagem}</Alert>}
        <Tabela 
        clientes={clientes}
        onMudarPagina={mudarPagina}
        pagina={pagina}
        totalPaginas={totalPaginas}
        onEditar={editar}
        onDeletar={deletar}/>
        </>
    )
}