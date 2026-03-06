import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SalleDocument = HydratedDocument<Salle>;

export const TYPES_SALLE = ['standard', 'laboratoire', 'informatique', 'sport', 'arts'] as const;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Salle {
  @Prop({ required: true, unique: true }) nom: string;
  @Prop({ default: 30 }) capacite: number;
  @Prop({ default: '' }) description: string;
  @Prop({ default: 'standard', enum: TYPES_SALLE }) type: string;
}

export const SalleSchema = SchemaFactory.createForClass(Salle);
