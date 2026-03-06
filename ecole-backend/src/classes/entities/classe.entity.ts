import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ClasseDocument = HydratedDocument<Classe>;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Classe {
  @Prop({ required: true }) nom: string;
  @Prop({ required: true }) niveau: string;
  @Prop({ required: true }) annee_scolaire: string;
  @Prop({ default: 30 }) capacite: number;
  @Prop({ required: true }) salle: string;
  @Prop({ default: 'fixe', enum: ['fixe', 'variable'] }) salle_type: string;
}

export const ClasseSchema = SchemaFactory.createForClass(Classe);
