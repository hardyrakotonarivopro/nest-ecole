import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { SallesService } from './salles.service';
import { CreateSalleDto } from './dto/create-salle.dto';
import { UpdateSalleDto } from './dto/update-salle.dto';

@Controller('salles')
export class SallesController {
  constructor(private readonly service: SallesService) {}

  @Get()
  findAll() { return this.service.findAll(); }

  // Must be declared before :id to avoid route collision
  @Get('disponibles')
  findDisponibles(
    @Query('jour') jour: string,
    @Query('heure_debut') heure_debut: string,
    @Query('heure_fin') heure_fin: string,
    @Query('exclude_creneau_id') excludeCreneauId?: string,
  ): Promise<Array<Record<string, unknown>>> {
    return this.service.findDisponibles(jour, heure_debut, heure_fin, excludeCreneauId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Post()
  create(@Body() dto: CreateSalleDto) { return this.service.create(dto); }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSalleDto) { return this.service.update(id, dto); }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.service.remove(id); }
}
