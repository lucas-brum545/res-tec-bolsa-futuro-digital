import { Table, TableHead, TableRow, TableCell, TableBody, TableFooter, Pagination, IconButton, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from "@mui/material"
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import dayjs from 'dayjs';
import { useState } from "react";

export default function Tabela(props) {
    const [vendaParaDeletar, setVendaParaDeletar] = useState(null)
    const [exibirDetalhesCompra, setExibirDetalhesCompra] = useState(null)

    function mudarPagina(evento, novoValor){
        props.onMudarPagina(novoValor)
    }

    function excluir(){
       props.onDeletar(vendaParaDeletar)
       setVendaParaDeletar(null)
    }
    

    return(
        <>
        {vendaParaDeletar && 
                <Dialog open onClose={()=>setVendaParaDeletar(null)}>
                    <DialogTitle>
                        Deseja excluir a venda para o cliente {vendaParaDeletar.nomeCliente}?
                    </DialogTitle>
                    <DialogActions>
                        <Button type="button" onClick={()=>setVendaParaDeletar(null)}>Cancelar</Button>
                        <Button type="button" color="warning" onClick={excluir} sx={{fontWeight:'bold'}}>Excluir</Button>
                    </DialogActions>
                    </Dialog>}
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Nome do Cliente</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Data</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Valor Total</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Ações</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {props.vendas.map((row) => (
                    <TableRow key={row.id}>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>{row.nomeCliente}</TableCell>
                        {/* compras é um objeto com nomeProduto e quantidadeCompra, então precisamos mapear para exibir os produtos */}
                        {/* exibir somente quando o usuario clicar 'i' */}
                        {exibirDetalhesCompra &&
                            <Dialog open fullWidth>
                                <DialogTitle>Detalhes da compra de ID {exibirDetalhesCompra.id} </DialogTitle>
                                <DialogContent>
                                    {exibirDetalhesCompra.compras.map((compra, index) => (
                                        <div key={index}>
                                            <span style={{fontWeight:'bold'}}> Nome do produto: </span> {compra.nomeProduto} <span style={{fontWeight:'bold'}}> Quantidade: </span> {compra.quantidadeCompra}
                                        </div>
                                    ))}
                            </DialogContent>
                            <DialogActions>
                                <Button type="button" onClick={()=>{setExibirDetalhesCompra(null);}}>Voltar</Button>
                            </DialogActions>
                            </Dialog>}
                        <TableCell>{dayjs(row.data).format('DD/MM/YYYY HH:mm')}</TableCell>
                        <TableCell>R$ {row.valorTotal.toFixed(2)}</TableCell>
                        <TableCell>
                            <IconButton onClick={() => setExibirDetalhesCompra(row)}>
                                <InfoOutlinedIcon />
                            </IconButton>
                            <IconButton onClick={() => props.onEditar(row)}>
                                <EditOutlinedIcon />
                            </IconButton>
                            <IconButton onClick={() => setVendaParaDeletar(row)}>
                                <DeleteOutlineOutlinedIcon />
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
    )
}