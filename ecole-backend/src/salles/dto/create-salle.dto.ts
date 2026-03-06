import { IsString, IsNotEmpty, IsOptional, IsInt, Min, IsIn } from 'class-validator';
import { TYPES_SALLE } from '../entities/salle.entity';

export class CreateSalleDto {
  @IsString() @IsNotEmpty() nom: string;
  @IsOptional() @IsInt() @Min(1) capacite?: number;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsIn(TYPES_SALLE) type?: string;
}
