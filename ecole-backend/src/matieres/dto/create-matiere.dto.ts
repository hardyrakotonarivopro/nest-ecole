import { IsString, IsNumber, IsOptional, IsNotEmpty, Min } from 'class-validator';

export class CreateMatiereDto {
  @IsString() @IsNotEmpty() nom: string;
  @IsString() @IsNotEmpty() code: string;
  @IsNumber() @Min(0.5) coefficient: number;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() couleur?: string;
}
