import mongoose, { Schema, Document } from 'mongoose';

// Interface para Tipagem no TypeScript
export interface IEvento extends Document {
    titulo: string;
    descricao?: string;
    data: Date;
    local: string;
    valor: number;
}

// Definição do Schema conforme requisitos do PDF
const EventoSchema: Schema = new Schema({
    titulo: { type: String, required: true },
    descricao: { type: String, required: false },
    data: { type: Date, required: true },
    local: { type: String, required: true },
    valor: { type: Number, required: true }
});

export default mongoose.model<IEvento>('Evento', EventoSchema);