import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";
import { useState } from "react";
import api from '../../services/api'

export default function CadastrarAdmin(props){
    const [mensagem, setMensagem] = useState('')


    async function cadastrar(formData){
        let usuario = {
            username: formData.get("username"),
            password: formData.get("password")
        }

        try{
            await api.post("/users", usuario)
            alert('Administrador cadastrado com sucesso!')
            props.onFechar()
        }
        catch(error){
            setMensagem(error.response.data.mensagem)
        }
    }

    return <>
    <Dialog open fullWidth>
        <DialogTitle>Cadastrar Novo Admin</DialogTitle>
        <form action={cadastrar}>
            <DialogContent>
                <Stack spacing={2} sx={{mt:3}}>
                    <TextField name="username" required label="Usuário" placeholder="Usuário"></TextField>
                    <TextField name="password" required label="Senha" placeholder="Senha"></TextField>
                    {mensagem && <Alert severity="error">{mensagem}</Alert>}
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button type="button" onClick={props.onFechar}>Cancelar</Button>
                <Button type="sybmit" color="success">Cadastrar</Button>
            </DialogActions>
        </form>

    </Dialog>
    </>
}