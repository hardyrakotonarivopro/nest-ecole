import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Eleve, EleveSchema } from './entities/eleve.entity';
import { ElevesService } from './eleves.service';
import { ElevesController } from './eleves.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: Eleve.name, schema: EleveSchema }]), EventsModule],
  providers: [ElevesService],
  controllers: [ElevesController],
  exports: [ElevesService],
})
export class ElevesModule {}
