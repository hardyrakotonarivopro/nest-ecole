import { IsString, IsNumber, IsIn, IsOptional, IsNotEmpty, Min, Max } from 'class-validator';

export class CreateNoteDto {
  @IsString() @IsNotEmpty() eleve_id: string;
  @IsString() @IsNotEmpty() matiere_id: string;
  @IsNumber() @Min(0) @Max(20) valeur: number;
  @IsIn([1, 2, 3]) trimestre: number;
  @IsString() @IsNotEmpty() date: string;
  @IsOptional() @IsString() commentaire?: string;
}
