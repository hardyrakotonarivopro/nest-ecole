import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Eleve, EleveDocument } from './entities/eleve.entity';
import { CreateEleveDto } from './dto/create-eleve.dto';
import { UpdateEleveDto } from './dto/update-eleve.dto';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class ElevesService {
  constructor(
    @InjectModel(Eleve.name) private model: Model<EleveDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().exec(); }

  findByClasse(classeId: string) { return this.model.find({ classe_id: classeId }).exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Élève #${id} introuvable`);
    return item;
  }

  async create(dto: CreateEleveDto) {
    const created = await this.model.create(dto);
    this.events.emitEleveChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateEleveDto) {
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Élève #${id} introuvable`);
    this.events.emitEleveChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitEleveChange('deleted', { id });
  }
}
