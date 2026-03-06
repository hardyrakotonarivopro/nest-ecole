import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { ElevesService } from './eleves.service';
import { CreateEleveDto } from './dto/create-eleve.dto';
import { UpdateEleveDto } from './dto/update-eleve.dto';

@Controller('eleves')
export class ElevesController {
  constructor(private readonly service: ElevesService) {}
  @Get() findAll(@Query('classe_id') classeId?: string) {
    return classeId ? this.service.findByClasse(classeId) : this.service.findAll();
  }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Post() create(@Body() dto: CreateEleveDto) { return this.service.create(dto); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateEleveDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
