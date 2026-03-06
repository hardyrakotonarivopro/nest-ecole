import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Classe, ClasseSchema } from './entities/classe.entity';
import { ClassesService } from './classes.service';
import { ClassesController } from './classes.controller';
import { EventsModule } from '../gateway/events.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: Classe.name, schema: ClasseSchema }]), EventsModule],
  providers: [ClassesService],
  controllers: [ClassesController],
  exports: [ClassesService],
})
export class ClassesModule {}
