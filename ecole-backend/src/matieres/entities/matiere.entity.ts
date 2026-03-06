import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MatiereDocument = HydratedDocument<Matiere>;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Matiere {
  @Prop({ required: true }) nom: string;
  @Prop({ required: true, unique: true }) code: string;
  @Prop({ default: 1 }) coefficient: number;
  @Prop() description: string;
  @Prop({ default: '#2563eb' }) couleur: string;
}

export const MatiereSchema = SchemaFactory.createForClass(Matiere);
