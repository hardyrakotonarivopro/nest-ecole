import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Note, NoteDocument } from './entities/note.entity';
import { Matiere, MatiereDocument } from '../matieres/entities/matiere.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { EventsGateway } from '../gateway/events.gateway';

export interface BulletinMatiere {
  matiere_id: string;
  matiere_nom: string;
  code: string;
  coefficient: number;
  notes: number[];
  moyenne: number;
}

@Injectable()
export class NotesService {
  constructor(
    @InjectModel(Note.name) private model: Model<NoteDocument>,
    @InjectModel(Matiere.name) private matiereModel: Model<MatiereDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Note #${id} introuvable`);
    return item;
  }

  async create(dto: CreateNoteDto) {
    const created = await this.model.create(dto);
    this.events.emitNoteChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateNoteDto) {
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Note #${id} introuvable`);
    this.events.emitNoteChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitNoteChange('deleted', { id });
  }

  async getBulletin(eleveId: string, trimestre: number): Promise<BulletinMatiere[]> {
    const notes = await this.model.find({ eleve_id: eleveId, trimestre }).exec();
    const matieres = await this.matiereModel.find().exec();

    const map = new Map<string, BulletinMatiere>();
    for (const m of matieres) {
      map.set(m.id, { matiere_id: m.id, matiere_nom: m.nom, code: m.code, coefficient: m.coefficient, notes: [], moyenne: 0 });
    }
    for (const note of notes) {
      map.get(note.matiere_id)?.notes.push(note.valeur);
    }

    return [...map.values()]
      .filter(e => e.notes.length > 0)
      .map(e => ({ ...e, moyenne: Math.round((e.notes.reduce((a, b) => a + b, 0) / e.notes.length) * 10) / 10 }));
  }
}
