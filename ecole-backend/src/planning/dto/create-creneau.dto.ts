import { IsString, IsIn, IsNotEmpty } from 'class-validator';

const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'] as const;

export class CreateCreneauDto {
  @IsString() @IsNotEmpty() classe_id: string;
  @IsString() @IsNotEmpty() matiere_id: string;
  @IsIn(JOURS) jour: string;
  @IsString() @IsNotEmpty() heure_debut: string;
  @IsString() @IsNotEmpty() heure_fin: string;
  @IsString() @IsNotEmpty() salle: string;
  @IsString() @IsNotEmpty() enseignant: string;
}
