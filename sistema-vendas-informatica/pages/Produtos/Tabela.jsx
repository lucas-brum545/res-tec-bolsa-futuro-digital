import { Button, Dialog, DialogActions, DialogTitle, IconButton, Pagination, Table, TableBody, TableCell, TableFooter, TableHead, TableRow } from "@mui/material";
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useState } from "react";

export default function Tabela(props){
    const [produtoParaExcluir, setProdutoParaExcluir] = useState(null)

    function mudarPagina(evento, novoValor){
        props.onMudarPagina(novoValor)
    }
   
    function excluir(){
       props.onDeletar(produtoParaExcluir)
       setProdutoParaExcluir(null)
    }

    return <>
        {produtoParaExcluir &&
        <Dialog open onClose={()=>setProdutoParaExcluir(null)}>
            <DialogTitle>
                Deseja excluir o produto {produtoParaExcluir.nome}?
            </DialogTitle>
            <DialogActions>
                <Button type="button" onClick={()=>setProdutoParaExcluir(null)}>Cancelar</Button>
                <Button type="button" color="warning" onClick={excluir} sx={{fontWeight:'bold'}}>Excluir</Button>
            </DialogActions>
            </Dialog>}
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Nome</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Valor</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Estoque</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Ações</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {props.produtos.map((row)=>(
                    <TableRow key={row.id}>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>{row.nome}</TableCell>
                        <TableCell>R$ {row.valor}</TableCell>
                        <TableCell>{row.estoque}</TableCell>
                        <TableCell>
                            <IconButton onClick={()=>props.onEditar(row)}>
                                <EditOutlinedIcon/>
                            </IconButton>
                            <IconButton onClick={()=>setProdutoParaExcluir(row)}>
                                <DeleteOutlineOutlinedIcon/>
                            </IconButton>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={5}>
                        <Pagination
                            count={props.totalPaginas}
                            page={props.pagina}
                            onChange={mudarPagina} />
                    </TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    </>
}