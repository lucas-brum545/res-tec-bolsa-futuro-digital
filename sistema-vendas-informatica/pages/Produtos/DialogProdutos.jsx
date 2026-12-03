import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";

export default function DialogProdutos(props){

    function enviar(formData){
        if(formData.get('valor') > 0 && formData.get('estoque') > 0){
            let produto = {
                nome: formData.get('nome'),
                valor: formData.get('valor'),
                estoque: formData.get('estoque')
            }
            props.onEnviar(produto)
        }
        else{
            if(formData.get('valor') < 0){
                alert('Valor do produto inválido!')
            }
            else{ // por eliminacao quem é menor que zero é estoque
                alert('Número de estoque inválido!')
            }
        }
    }

    return (
        <>
        <Dialog open fullWidth maxWidth="sm">
            <form action={enviar}>
                <DialogTitle>{props.produto ? "Editar Produto" : "Cadastrar Novo Produto"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{mt:2}}>
                        <TextField label="Nome" name="nome" defaultValue={props.produto?.nome || ''} required id="outlined-basic" variant="outlined"></TextField>
                        <TextField label="Valor" name="valor" defaultValue={props.produto?.valor || ''} required slotProps={{htmlInput:{min:0, step:'0.01'}}} id="outlined-basic" variant="outlined"></TextField>
                        <TextField label="Quantidade em estoque" name="estoque" defaultValue={props.produto?.estoque || ''} required slotProps={{htmlInput:{min:0}}} id="outlined-basic" variant="outlined"></TextField>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button type="button" onClick={()=>props.onFechar()}>Cancelar</Button>
                    {/* habilitar o botão de salvar apenas se os campos estiverem preenchidos */}
                    <Button type="submit" variant="contained" color="success" sx={{fontWeight:'bold'}}>{props.produto ? "Salvar" : "Cadastrar"}</Button>
                </DialogActions>
            </form>

        </Dialog>
        </>
    )
}