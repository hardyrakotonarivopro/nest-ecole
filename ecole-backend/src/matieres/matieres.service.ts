import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Matiere, MatiereDocument } from './entities/matiere.entity';
import { CreateMatiereDto } from './dto/create-matiere.dto';
import { UpdateMatiereDto } from './dto/update-matiere.dto';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class MatieresService {
  constructor(
    @InjectModel(Matiere.name) private model: Model<MatiereDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Matière #${id} introuvable`);
    return item;
  }

  async create(dto: CreateMatiereDto) {
    const created = await this.model.create(dto);
    this.events.emitMatiereChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateMatiereDto) {
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Matière #${id} introuvable`);
    this.events.emitMatiereChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitMatiereChange('deleted', { id });
  }
}
