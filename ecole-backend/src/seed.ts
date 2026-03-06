/**
 * Script de remplissage de la base MongoDB
 * Usage: npm run seed
 */
import 'reflect-metadata';
import mongoose from 'mongoose';
import { ClasseSchema } from './classes/entities/classe.entity';
import { EleveSchema } from './eleves/entities/eleve.entity';
import { MatiereSchema } from './matieres/entities/matiere.entity';
import { NoteSchema } from './notes/entities/note.entity';
import { CreneauSchema } from './planning/entities/creneau.entity';

const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/ecole';

async function seed() {
  console.log('🔗 Connexion à MongoDB…');
  await mongoose.connect(MONGODB_URI);

  const ClasseModel = mongoose.model('Classe', ClasseSchema);
  const EleveModel = mongoose.model('Eleve', EleveSchema);
  const MatiereModel = mongoose.model('Matiere', MatiereSchema);
  const NoteModel = mongoose.model('Note', NoteSchema);
  const CreneauModel = mongoose.model('Creneau', CreneauSchema);

  console.log('🗑️  Suppression des données existantes…');
  await Promise.all([
    ClasseModel.deleteMany({}),
    EleveModel.deleteMany({}),
    MatiereModel.deleteMany({}),
    NoteModel.deleteMany({}),
    CreneauModel.deleteMany({}),
  ]);

  // ── Classes ────────────────────────────────────────────────────────────────
  console.log('🏫 Insertion des classes…');
  const classes = await ClasseModel.insertMany([
    { nom: '6ème A', niveau: '6ème', annee_scolaire: '2024-2025', capacite: 30, salle: 'Salle 101' },
    { nom: '5ème B', niveau: '5ème', annee_scolaire: '2024-2025', capacite: 28, salle: 'Salle 102' },
    { nom: '4ème A', niveau: '4ème', annee_scolaire: '2024-2025', capacite: 25, salle: 'Salle 201' },
    { nom: '3ème C', niveau: '3ème', annee_scolaire: '2024-2025', capacite: 27, salle: 'Salle 202' },
  ]);

  // ── Matières ───────────────────────────────────────────────────────────────
  console.log('📚 Insertion des matières…');
  const matieres = await MatiereModel.insertMany([
    { nom: 'Mathématiques',       code: 'MATH', coefficient: 4, description: 'Algèbre et géométrie',    couleur: '#2563eb' },
    { nom: 'Français',            code: 'FR',   coefficient: 4, description: 'Langue et littérature',   couleur: '#7c3aed' },
    { nom: 'Histoire-Géographie', code: 'HGE',  coefficient: 3, description: 'Histoire et géo',         couleur: '#059669' },
    { nom: 'Sciences',            code: 'SCI',  coefficient: 3, description: 'SVT et Physique-Chimie',  couleur: '#d97706' },
    { nom: 'Anglais',             code: 'ANG',  coefficient: 3, description: 'Langue vivante 1',        couleur: '#dc2626' },
    { nom: 'EPS',                 code: 'EPS',  coefficient: 2, description: 'Éducation physique',      couleur: '#0891b2' },
  ]);

  // ── Élèves ─────────────────────────────────────────────────────────────────
  console.log('👩‍🎓 Insertion des élèves…');
  const eleves = await EleveModel.insertMany([
    { nom: 'Martin',   prenom: 'Lucas',  date_naissance: '2012-03-15', genre: 'M', classe_id: classes[0].id, email: 'lucas.martin@ecole.fr'  },
    { nom: 'Dubois',   prenom: 'Emma',   date_naissance: '2012-07-22', genre: 'F', classe_id: classes[0].id, email: 'emma.dubois@ecole.fr'   },
    { nom: 'Bernard',  prenom: 'Nathan', date_naissance: '2012-11-08', genre: 'M', classe_id: classes[0].id },
    { nom: 'Petit',    prenom: 'Léa',    date_naissance: '2012-05-30', genre: 'F', classe_id: classes[0].id },
    { nom: 'Robert',   prenom: 'Hugo',   date_naissance: '2011-09-14', genre: 'M', classe_id: classes[1].id },
    { nom: 'Simon',    prenom: 'Chloé',  date_naissance: '2011-12-03', genre: 'F', classe_id: classes[1].id },
    { nom: 'Laurent',  prenom: 'Tom',    date_naissance: '2011-04-19', genre: 'M', classe_id: classes[1].id },
    { nom: 'Michel',   prenom: 'Inès',   date_naissance: '2010-08-25', genre: 'F', classe_id: classes[2].id },
    { nom: 'Garcia',   prenom: 'Théo',   date_naissance: '2010-02-11', genre: 'M', classe_id: classes[2].id },
    { nom: 'David',    prenom: 'Manon',  date_naissance: '2009-06-07', genre: 'F', classe_id: classes[3].id },
    { nom: 'Leroy',    prenom: 'Louis',  date_naissance: '2009-10-18', genre: 'M', classe_id: classes[3].id },
  ]);

  // ── Notes (trimestre 1, 4 premiers élèves × 6 matières) ───────────────────
  console.log('📝 Insertion des notes…');
  const today = new Date().toISOString().split('T')[0];
  const noteData = [];
  for (const eleve of eleves.slice(0, 4)) {
    for (const matiere of matieres) {
      noteData.push({
        eleve_id: eleve.id,
        matiere_id: matiere.id,
        valeur: Math.round((Math.random() * 8 + 10) * 10) / 10, // 10–18
        trimestre: 1,
        date: today,
      });
    }
  }
  await NoteModel.insertMany(noteData);

  // ── Planning classe 6ème A ─────────────────────────────────────────────────
  console.log('📅 Insertion du planning (6ème A)…');
  await CreneauModel.insertMany([
    { classe_id: classes[0].id, matiere_id: matieres[0].id, matiere_nom: 'Mathématiques',       matiere_couleur: '#2563eb', jour: 'Lundi',    heure_debut: '08:00', heure_fin: '09:00', salle: 'Salle 101', enseignant: 'M. Dupont'  },
    { classe_id: classes[0].id, matiere_id: matieres[1].id, matiere_nom: 'Français',             matiere_couleur: '#7c3aed', jour: 'Lundi',    heure_debut: '10:00', heure_fin: '11:00', salle: 'Salle 101', enseignant: 'Mme Martin' },
    { classe_id: classes[0].id, matiere_id: matieres[2].id, matiere_nom: 'Histoire-Géographie',  matiere_couleur: '#059669', jour: 'Mardi',    heure_debut: '09:00', heure_fin: '10:00', salle: 'Salle 101', enseignant: 'M. Leroy'   },
    { classe_id: classes[0].id, matiere_id: matieres[4].id, matiere_nom: 'Anglais',              matiere_couleur: '#dc2626', jour: 'Mercredi', heure_debut: '08:00', heure_fin: '09:00', salle: 'Salle 101', enseignant: 'Mme Smith'  },
    { classe_id: classes[0].id, matiere_id: matieres[3].id, matiere_nom: 'Sciences',             matiere_couleur: '#d97706', jour: 'Jeudi',    heure_debut: '14:00', heure_fin: '15:00', salle: 'Labo 1',    enseignant: 'M. Bernard' },
    { classe_id: classes[0].id, matiere_id: matieres[5].id, matiere_nom: 'EPS',                  matiere_couleur: '#0891b2', jour: 'Vendredi', heure_debut: '10:00', heure_fin: '12:00', salle: 'Gymnase',   enseignant: 'M. Girard'  },
  ]);

  console.log(`\n✅ Base de données remplie avec succès!`);
  console.log(`   • ${classes.length} classes`);
  console.log(`   • ${matieres.length} matières`);
  console.log(`   • ${eleves.length} élèves`);
  console.log(`   • ${noteData.length} notes`);
  console.log(`   • 6 créneaux de planning\n`);

  await mongoose.disconnect();
}

seed().catch(err => { console.error('❌ Erreur:', err.message); process.exit(1); });
