import { IsString, IsIn, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateEleveDto {
  @IsString() @IsNotEmpty() nom: string;
  @IsString() @IsNotEmpty() prenom: string;
  @IsString() @IsNotEmpty() date_naissance: string;
  @IsIn(['M', 'F']) genre: string;
  @IsString() @IsNotEmpty() classe_id: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() telephone?: string;
  @IsOptional() @IsString() adresse?: string;
}
