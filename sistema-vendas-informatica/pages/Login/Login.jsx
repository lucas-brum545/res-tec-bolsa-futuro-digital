import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router';
import CadastrarAdmin from '../CadastrarAdmin/CadastrarAdmin';
import api from '../../services/api'

export default function Login(){
    const navegador = useNavigate();
    const [mensagem, setMensagem] = useState('');
    const [open, setOpen] = useState(true);
    const [exibirCadastro, setExibirCadastro] = useState(false)

    async function logar(formData){
        let login = {
            username: formData.get('username'),
            password: formData.get('password')
        }

        try {
            await api.post("/auth/login", login);
            setMensagem('');
            setOpen(false);
            navegador("/");
        } catch(error) {
            setMensagem(error.response?.data?.mensagem || "Erro ao efetuar login. Tente novamente.");
        }
    }

    return (
        <Dialog open={open} fullWidth>
            {exibirCadastro && <CadastrarAdmin onFechar={()=>setExibirCadastro(false)}/>}
            <DialogTitle sx={{ display: 'flex', justifyContent: 'center', borderRadius:'20px', fontWeight:'bold', padding:'30px' }}>
                SISTEMA DE VENDAS DE INFORMÁTICA
            </DialogTitle>
            
            <p style={{textAlign:'center'}}>Faça login para continuar</p>
            <form action={logar}>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 3, display:'flex', justifyContent:'center', padding:'15px'}}>
                        
                        <TextField name='username' label='Usuário' placeholder='Usuário' required />
                        <TextField name='password' label='Senha' type='password' placeholder='Senha' required />
                        {mensagem && <Alert severity='error'>{mensagem}</Alert>}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button type='button' color='primary' sx={{fontWeight:'bold'}} onClick={()=>setExibirCadastro(true)}>Cadastrar</Button>
                    <Button type='submit' variant='contained' color='success' sx={{fontWeight:'bold'}}>Logar</Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}