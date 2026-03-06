import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Salle, SalleDocument } from './entities/salle.entity';
import { Creneau, CreneauDocument } from '../planning/entities/creneau.entity';
import { CreateSalleDto } from './dto/create-salle.dto';
import { UpdateSalleDto } from './dto/update-salle.dto';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class SallesService {
  constructor(
    @InjectModel(Salle.name) private model: Model<SalleDocument>,
    @InjectModel(Creneau.name) private creneauModel: Model<CreneauDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().sort({ nom: 1 }).exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Salle #${id} introuvable`);
    return item;
  }

  async findDisponibles(jour: string, heure_debut: string, heure_fin: string, excludeCreneauId?: string): Promise<Array<Record<string, unknown>>> {
    const salles = await this.model.find().sort({ nom: 1 }).exec();

    const query: Record<string, unknown> = {
      jour,
      heure_debut: { $lt: heure_fin },
      heure_fin: { $gt: heure_debut },
    };
    if (excludeCreneauId) query._id = { $ne: excludeCreneauId };

    const creneauxOccupes = await this.creneauModel.find(query).exec();
    const sallesOccupees = new Map(creneauxOccupes.map(c => [c.salle, c]));

    return salles.map(s => {
      const occupant = sallesOccupees.get(s.nom);
      return {
        ...s.toJSON(),
        disponible: !occupant,
        occupant: occupant
          ? { classe_id: occupant.classe_id, matiere_nom: occupant.matiere_nom, heure_debut: occupant.heure_debut, heure_fin: occupant.heure_fin }
          : null,
      };
    });
  }

  async create(dto: CreateSalleDto) {
    const exists = await this.model.findOne({ nom: dto.nom }).exec();
    if (exists) throw new ConflictException(`Une salle nommée "${dto.nom}" existe déjà`);
    const created = await this.model.create(dto);
    this.events.emitSalleChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateSalleDto) {
    if (dto.nom) {
      const exists = await this.model.findOne({ nom: dto.nom, _id: { $ne: id } }).exec();
      if (exists) throw new ConflictException(`Une salle nommée "${dto.nom}" existe déjà`);
    }
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Salle #${id} introuvable`);
    this.events.emitSalleChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    const salle = await this.findOne(id);
    const usage = await this.creneauModel.countDocuments({ salle: salle.nom }).exec();
    if (usage > 0) {
      throw new ConflictException(
        `La salle "${salle.nom}" est utilisée dans ${usage} créneau(x) et ne peut pas être supprimée`,
      );
    }
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitSalleChange('deleted', { id });
  }

  count() { return this.model.countDocuments().exec(); }
}
