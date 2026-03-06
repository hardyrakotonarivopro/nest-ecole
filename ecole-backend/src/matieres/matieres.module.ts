import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Matiere, MatiereSchema } from './entities/matiere.entity';
import { MatieresService } from './matieres.service';
import { MatieresController } from './matieres.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: Matiere.name, schema: MatiereSchema }]), EventsModule],
  providers: [MatieresService],
  controllers: [MatieresController],
  exports: [MatieresService],
})
export class MatieresModule {}
