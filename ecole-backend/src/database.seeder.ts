import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Classe, ClasseDocument } from './classes/entities/classe.entity';
import { Eleve, EleveDocument } from './eleves/entities/eleve.entity';
import { Matiere, MatiereDocument } from './matieres/entities/matiere.entity';
import { Note, NoteDocument } from './notes/entities/note.entity';
import { Creneau, CreneauDocument } from './planning/entities/creneau.entity';
import { Salle, SalleDocument } from './salles/entities/salle.entity';

@Injectable()
export class DatabaseSeeder implements OnApplicationBootstrap {
  constructor(
    @InjectModel(Classe.name) private classeModel: Model<ClasseDocument>,
    @InjectModel(Eleve.name) private eleveModel: Model<EleveDocument>,
    @InjectModel(Matiere.name) private matiereModel: Model<MatiereDocument>,
    @InjectModel(Note.name) private noteModel: Model<NoteDocument>,
    @InjectModel(Creneau.name) private creneauModel: Model<CreneauDocument>,
    @InjectModel(Salle.name) private salleModel: Model<SalleDocument>,
  ) {}

  async onApplicationBootstrap() {
    if (await this.classeModel.countDocuments() > 0) return;

    const classes = await this.classeModel.insertMany([
      { nom: '6ème A', niveau: '6ème', annee_scolaire: '2024-2025', capacite: 30, salle: 'Salle 101' },
      { nom: '5ème B', niveau: '5ème', annee_scolaire: '2024-2025', capacite: 28, salle: 'Salle 102' },
      { nom: '4ème A', niveau: '4ème', annee_scolaire: '2024-2025', capacite: 25, salle: 'Salle 201' },
      { nom: '3ème C', niveau: '3ème', annee_scolaire: '2024-2025', capacite: 27, salle: 'Salle 202' },
    ]);

    const matieres = await this.matiereModel.insertMany([
      { nom: 'Mathématiques', code: 'MATH', coefficient: 4, description: 'Algèbre et géométrie', couleur: '#2563eb' },
      { nom: 'Français', code: 'FR', coefficient: 4, description: 'Langue et littérature', couleur: '#7c3aed' },
      { nom: 'Histoire-Géographie', code: 'HGE', coefficient: 3, description: 'Histoire et géo', couleur: '#059669' },
      { nom: 'Sciences', code: 'SCI', coefficient: 3, description: 'SVT et Physique-Chimie', couleur: '#d97706' },
      { nom: 'Anglais', code: 'ANG', coefficient: 3, description: 'Langue vivante 1', couleur: '#dc2626' },
      { nom: 'EPS', code: 'EPS', coefficient: 2, description: 'Éducation physique', couleur: '#0891b2' },
    ]);

    const eleves = await this.eleveModel.insertMany([
      { nom: 'Martin', prenom: 'Lucas', date_naissance: '2012-03-15', genre: 'M', classe_id: classes[0].id, email: 'lucas.martin@ecole.fr' },
      { nom: 'Dubois', prenom: 'Emma', date_naissance: '2012-07-22', genre: 'F', classe_id: classes[0].id, email: 'emma.dubois@ecole.fr' },
      { nom: 'Bernard', prenom: 'Nathan', date_naissance: '2012-11-08', genre: 'M', classe_id: classes[0].id },
      { nom: 'Petit', prenom: 'Léa', date_naissance: '2012-05-30', genre: 'F', classe_id: classes[0].id },
      { nom: 'Robert', prenom: 'Hugo', date_naissance: '2011-09-14', genre: 'M', classe_id: classes[1].id },
      { nom: 'Simon', prenom: 'Chloé', date_naissance: '2011-12-03', genre: 'F', classe_id: classes[1].id },
      { nom: 'Laurent', prenom: 'Tom', date_naissance: '2011-04-19', genre: 'M', classe_id: classes[1].id },
      { nom: 'Michel', prenom: 'Inès', date_naissance: '2010-08-25', genre: 'F', classe_id: classes[2].id },
      { nom: 'Garcia', prenom: 'Théo', date_naissance: '2010-02-11', genre: 'M', classe_id: classes[2].id },
      { nom: 'David', prenom: 'Manon', date_naissance: '2009-06-07', genre: 'F', classe_id: classes[3].id },
      { nom: 'Leroy', prenom: 'Louis', date_naissance: '2009-10-18', genre: 'M', classe_id: classes[3].id },
    ]);

    const today = new Date().toISOString().split('T')[0];
    const noteData = [];
    for (const eleve of eleves.slice(0, 4)) {
      for (const matiere of matieres) {
        noteData.push({ eleve_id: eleve.id, matiere_id: matiere.id, valeur: Math.round((Math.random() * 8 + 10) * 10) / 10, trimestre: 1, date: today });
      }
    }
    await this.noteModel.insertMany(noteData);

    await this.salleModel.insertMany([
      { nom: 'Salle 101', capacite: 30, description: 'Salle principale 6ème', type: 'standard' },
      { nom: 'Salle 102', capacite: 28, description: 'Salle principale 5ème', type: 'standard' },
      { nom: 'Salle 201', capacite: 25, description: 'Salle principale 4ème', type: 'standard' },
      { nom: 'Salle 202', capacite: 27, description: 'Salle principale 3ème', type: 'standard' },
      { nom: 'Labo 1', capacite: 24, description: 'Laboratoire sciences', type: 'laboratoire' },
      { nom: 'Labo Info', capacite: 20, description: 'Salle informatique', type: 'informatique' },
      { nom: 'Gymnase', capacite: 60, description: 'Gymnase EPS', type: 'sport' },
      { nom: 'Salle Arts', capacite: 25, description: 'Salle arts plastiques', type: 'arts' },
    ]);

    await this.creneauModel.insertMany([
      { classe_id: classes[0].id, matiere_id: matieres[0].id, matiere_nom: 'Mathématiques', matiere_couleur: '#2563eb', jour: 'Lundi', heure_debut: '08:00', heure_fin: '09:00', salle: 'Salle 101', enseignant: 'M. Dupont' },
      { classe_id: classes[0].id, matiere_id: matieres[1].id, matiere_nom: 'Français', matiere_couleur: '#7c3aed', jour: 'Lundi', heure_debut: '10:00', heure_fin: '11:00', salle: 'Salle 101', enseignant: 'Mme Martin' },
      { classe_id: classes[0].id, matiere_id: matieres[2].id, matiere_nom: 'Histoire-Géographie', matiere_couleur: '#059669', jour: 'Mardi', heure_debut: '09:00', heure_fin: '10:00', salle: 'Salle 101', enseignant: 'M. Leroy' },
      { classe_id: classes[0].id, matiere_id: matieres[4].id, matiere_nom: 'Anglais', matiere_couleur: '#dc2626', jour: 'Mercredi', heure_debut: '08:00', heure_fin: '09:00', salle: 'Salle 101', enseignant: 'Mme Smith' },
      { classe_id: classes[0].id, matiere_id: matieres[3].id, matiere_nom: 'Sciences', matiere_couleur: '#d97706', jour: 'Jeudi', heure_debut: '14:00', heure_fin: '15:00', salle: 'Labo 1', enseignant: 'M. Bernard' },
      { classe_id: classes[0].id, matiere_id: matieres[5].id, matiere_nom: 'EPS', matiere_couleur: '#0891b2', jour: 'Vendredi', heure_debut: '10:00', heure_fin: '12:00', salle: 'Gymnase', enseignant: 'M. Girard' },
    ]);

    console.log('✅ Base de données initialisée avec succès!');
  }
}
