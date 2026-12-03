import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";

export default function DialogClientes(props) {
    function enviar(formData){
        // verificar se o cpf é válido (11 dígitos e apenas números)
        let cpf = formData.get("cpf")
        if (cpf.length !== 11 || !/^\d+$/.test(cpf)) {
            alert("CPF inválido! O CPF deve conter 11 dígitos e apenas números.");
            return;
        }
        let cliente = {
            nome: formData.get("nome"),
            cpf: formData.get("cpf")
        }

        props.onEnviar(cliente)
    }

    return(
        <>
        <Dialog open fullWidth maxWidth="sm">
            <form action={enviar}>
                <DialogTitle>{props.cliente ? "Editar Cliente" : "Cadastrar Novo Cliente"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{mt:2}}>
                        <TextField label="Nome" name="nome" defaultValue={props.cliente?.nome || ''} required id="outlined-basic" variant="outlined"></TextField>
                        <TextField label="CPF" name="cpf" defaultValue={props.cliente?.cpf || ''} required id="outlined-basic" variant="outlined"></TextField>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button type="button" onClick={()=>props.onFechar()}>Cancelar</Button>
                    <Button type="submit" variant="contained" color="success" sx={{fontWeight:'bold'}}>{props.cliente ? "Salvar" : "Cadastrar"}</Button>
                </DialogActions>
            </form>
        </Dialog>
        </>
    )
}