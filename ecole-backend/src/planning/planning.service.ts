import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Creneau, CreneauDocument } from './entities/creneau.entity';
import { Matiere, MatiereDocument } from '../matieres/entities/matiere.entity';
import { CreateCreneauDto } from './dto/create-creneau.dto';
import { UpdateCreneauDto } from './dto/update-creneau.dto';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class PlanningService {
  constructor(
    @InjectModel(Creneau.name) private model: Model<CreneauDocument>,
    @InjectModel(Matiere.name) private matiereModel: Model<MatiereDocument>,
    private events: EventsGateway,
  ) {}

  findAll() { return this.model.find().exec(); }

  findByClasse(classeId: string) { return this.model.find({ classe_id: classeId }).exec(); }

  async findOne(id: string) {
    const item = await this.model.findById(id).exec();
    if (!item) throw new NotFoundException(`Créneau #${id} introuvable`);
    return item;
  }

  private async checkSalleDisponible(salle: string, jour: string, heure_debut: string, heure_fin: string, excludeId?: string) {
    const query: Record<string, unknown> = {
      salle,
      jour,
      heure_debut: { $lt: heure_fin },
      heure_fin: { $gt: heure_debut },
    };
    if (excludeId) query._id = { $ne: excludeId };
    const conflict = await this.model.findOne(query).exec();
    if (conflict) {
      throw new ConflictException(
        `La salle "${salle}" est déjà occupée le ${jour} de ${conflict.heure_debut} à ${conflict.heure_fin} (${conflict.matiere_nom})`,
      );
    }
  }

  async create(dto: CreateCreneauDto) {
    await this.checkSalleDisponible(dto.salle, dto.jour, dto.heure_debut, dto.heure_fin);
    const matiere = await this.matiereModel.findById(dto.matiere_id).exec();
    const created = await this.model.create({
      ...dto,
      matiere_nom: matiere?.nom ?? '',
      matiere_couleur: matiere?.couleur ?? '#2563eb',
    });
    this.events.emitCreneauChange('created', created);
    return created;
  }

  async update(id: string, dto: UpdateCreneauDto) {
    const current = await this.findOne(id);
    const salle = dto.salle ?? current.salle;
    const jour = dto.jour ?? current.jour;
    const heure_debut = dto.heure_debut ?? current.heure_debut;
    const heure_fin = dto.heure_fin ?? current.heure_fin;
    await this.checkSalleDisponible(salle, jour, heure_debut, heure_fin, id);

    const patch: Record<string, unknown> = { ...dto };
    if (dto.matiere_id) {
      const matiere = await this.matiereModel.findById(dto.matiere_id).exec();
      if (matiere) { patch.matiere_nom = matiere.nom; patch.matiere_couleur = matiere.couleur; }
    }
    const updated = await this.model.findByIdAndUpdate(id, patch, { new: true }).exec();
    if (!updated) throw new NotFoundException(`Créneau #${id} introuvable`);
    this.events.emitCreneauChange('updated', updated);
    return updated;
  }

  async remove(id: string) {
    await this.model.findByIdAndDelete(id).exec();
    this.events.emitCreneauChange('deleted', { id });
  }
}
