import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CreneauDocument = HydratedDocument<Creneau>;
export type JourSemaine = 'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi';

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Creneau {
  @Prop({ required: true }) classe_id: string;
  @Prop({ required: true }) matiere_id: string;
  @Prop({ required: true }) matiere_nom: string;
  @Prop({ default: '#2563eb' }) matiere_couleur: string;
  @Prop({ required: true }) jour: string;
  @Prop({ required: true }) heure_debut: string;
  @Prop({ required: true }) heure_fin: string;
  @Prop({ required: true }) salle: string;
  @Prop({ required: true }) enseignant: string;
}

export const CreneauSchema = SchemaFactory.createForClass(Creneau);
