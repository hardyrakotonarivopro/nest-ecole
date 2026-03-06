import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Classe, ClasseDocument } from './entities/classe.entity';
import { CreateClasseDto } from './dto/create-classe.dto';
import { UpdateClasseDto } from './dto/update-classe.dto';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class ClassesService {
  constructor(
    @InjectModel(Classe.name) private model: Model<ClasseDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Classe #${id} introuvable`);
    return item;
  }

  async create(dto: CreateClasseDto) {
    const created = await this.model.create(dto);
    this.events.emitClasseChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateClasseDto) {
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Classe #${id} introuvable`);
    this.events.emitClasseChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitClasseChange('deleted', { id });
  }

  count() { return this.model.countDocuments().exec(); }
}
