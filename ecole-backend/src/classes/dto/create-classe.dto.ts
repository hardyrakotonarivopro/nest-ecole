import { IsString, IsInt, IsNotEmpty, Min, IsOptional, IsIn } from 'class-validator';

export class CreateClasseDto {
  @IsString() @IsNotEmpty() nom: string;
  @IsString() @IsNotEmpty() niveau: string;
  @IsString() @IsNotEmpty() annee_scolaire: string;
  @IsInt() @Min(1) capacite: number;
  @IsString() @IsNotEmpty() salle: string;
  @IsOptional() @IsIn(['fixe', 'variable']) salle_type?: string;
}
