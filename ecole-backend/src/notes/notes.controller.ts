import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Controller('notes')
export class NotesController {
  constructor(private readonly service: NotesService) {}
  @Get() findAll() { return this.service.findAll(); }
  @Get('bulletin/:eleveId') getBulletin(
    @Param('eleveId') eleveId: string,
    @Query('trimestre') trimestre?: string,
  ) { return this.service.getBulletin(eleveId, trimestre ? +trimestre : 1); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Post() create(@Body() dto: CreateNoteDto) { return this.service.create(dto); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateNoteDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
