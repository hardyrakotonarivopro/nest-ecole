import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NoteDocument = HydratedDocument<Note>;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Note {
  @Prop({ required: true }) eleve_id: string;
  @Prop({ required: true }) matiere_id: string;
  @Prop({ required: true, min: 0, max: 20 }) valeur: number;
  @Prop({ required: true, enum: [1, 2, 3] }) trimestre: number;
  @Prop({ required: true }) date: string;
  @Prop() commentaire: string;
}

export const NoteSchema = SchemaFactory.createForClass(Note);
