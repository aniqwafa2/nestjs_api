import { Module } from '@nestjs/common';
import { DosenService } from './dosen.service';
import { DosenController } from './dosen.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dosen } from './entities/dosen.entity';
import { Jadwal } from 'src/jadwal/entities/jadwal.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Dosen, Jadwal])],
  controllers: [DosenController],
  providers: [DosenService],
})
export class DosenModule {}
