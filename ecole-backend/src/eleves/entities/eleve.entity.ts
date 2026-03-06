import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EleveDocument = HydratedDocument<Eleve>;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Eleve {
  @Prop({ required: true }) nom: string;
  @Prop({ required: true }) prenom: string;
  @Prop({ required: true }) date_naissance: string;
  @Prop({ required: true, enum: ['M', 'F'] }) genre: string;
  @Prop({ required: true }) classe_id: string;
  @Prop() email: string;
  @Prop() telephone: string;
  @Prop() adresse: string;
}

export const EleveSchema = SchemaFactory.createForClass(Eleve);
