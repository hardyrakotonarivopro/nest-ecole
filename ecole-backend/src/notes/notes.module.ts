import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Note, NoteSchema } from './entities/note.entity';
import { Matiere, MatiereSchema } from '../matieres/entities/matiere.entity';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Note.name, schema: NoteSchema },
      { name: Matiere.name, schema: MatiereSchema },
    ]),
    EventsModule,
  ],
  providers: [NotesService],
  controllers: [NotesController],
  exports: [NotesService],
})
export class NotesModule {}
