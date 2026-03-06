import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Creneau, CreneauSchema } from './entities/creneau.entity';
import { Matiere, MatiereSchema } from '../matieres/entities/matiere.entity';
import { PlanningService } from './planning.service';
import { PlanningController } from './planning.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Creneau.name, schema: CreneauSchema },
      { name: Matiere.name, schema: MatiereSchema },
    ]),
    EventsModule,
  ],
  providers: [PlanningService],
  controllers: [PlanningController],
  exports: [PlanningService],
})
export class PlanningModule {}
