import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import connectDB from './database';
import Evento from './models/Evento';

const app = express();

// Configurações
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public'))); // Serve o Frontend 

// Conectar ao Banco
connectDB();

// --- ROTAS CRUD ---

// 1. CRIAR: Adicionar novo evento
app.post('/api/eventos', async (req: Request, res: Response) => {
    try {
        const novoEvento = new Evento(req.body);
        await novoEvento.save();
        res.status(201).json({ message: 'Evento criado com sucesso!', evento: novoEvento });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar evento', error });
    }
});

// 2. LER: Listar todos ou pesquisar por título
app.get('/api/eventos', async (req: Request, res: Response) => {
    try {
        const { titulo } = req.query;
        // Se houver query 'titulo', filtra, senão traz tudo
        const filtro = titulo ? { titulo: { $regex: titulo, $options: 'i' } } : {};
        const eventos = await Evento.find(filtro);
        res.json(eventos);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar eventos', error });
    }
});

// 3. ATUALIZAR: Editar informações
app.put('/api/eventos/:id', async (req: Request, res: Response) => {
    try {
        const eventoAtualizado = await Evento.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Evento atualizado com sucesso!', evento: eventoAtualizado });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar evento', error });
    }
});

app.delete('/api/eventos/:id', async (req: Request, res: Response) => {
    try {
        await Evento.findByIdAndDelete(req.params.id);
        res.json({ message: 'Evento removido com sucesso!' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover evento', error });
    }
});

// Execução na porta 3000 
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});