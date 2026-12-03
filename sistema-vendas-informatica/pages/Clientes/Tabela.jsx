import { Table, TableHead, TableRow, TableCell, TableBody, TableFooter, Pagination, IconButton, Dialog, DialogTitle, DialogActions, Button } from "@mui/material"
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useState } from "react";

export default function Tabela(props) {
    const [clienteParaDeletar, setClienteParaDeletar] = useState(null);
    
    function excluir(){
        props.onDeletar(clienteParaDeletar)
        setClienteParaDeletar(null)
    }

    function mudarPagina(evento, novoValor) {
        props.onMudarPagina(novoValor)
    }

    return (<>
    {clienteParaDeletar && (<Dialog open onClose={() => setClienteParaDeletar(null)}>
        <DialogTitle>
            Deseja excluir o cliente {clienteParaDeletar.nome}?
        </DialogTitle>
        <DialogActions>
            <Button type="button" onClick={()=>setClienteParaDeletar(null)}>Cancelar</Button>
            <Button type="button" color="warning" sx={{fontWeight:'bold'}} onClick={excluir}>Excluir</Button>
        </DialogActions>
    </Dialog>)}
    
    <Table>
        <TableHead>
            <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Nome</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>CPF</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Ações</TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
            {props.clientes.map((row) => (
                <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.nome}</TableCell>
                    <TableCell>{row.cpf}</TableCell>
                    <TableCell>
                        <IconButton onClick={() => props.onEditar(row)}>
                            <EditOutlinedIcon />
                        </IconButton>
                        <IconButton onClick={() => setClienteParaDeletar(row)}>
                            <DeleteOutlineOutlinedIcon />
                        </IconButton>
                    </TableCell>
                </TableRow>
            ))}
        </TableBody>
        <TableFooter>
            <TableRow>
                <TableCell colSpan={4}>
                    <Pagination
                        count={props.totalPaginas}
                        page={props.pagina}
                        onChange={mudarPagina}
                    />
                </TableCell>
            </TableRow>
        </TableFooter>
    </Table>
    </>)
}
