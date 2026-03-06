import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Salle, SalleSchema } from './entities/salle.entity';
import { Creneau, CreneauSchema } from '../planning/entities/creneau.entity';
import { SallesService } from './salles.service';
import { SallesController } from './salles.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Salle.name, schema: SalleSchema },
      { name: Creneau.name, schema: CreneauSchema },
    ]),
    EventsModule,
  ],
  providers: [SallesService],
  controllers: [SallesController],
  exports: [SallesService],
})
export class SallesModule {}
