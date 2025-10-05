import { Module } from '@nestjs/common';
import { EnrollService } from './enroll.service';
import { EnrollController } from './enroll.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Enroll } from './entities/enroll.entity';
import { Jadwal } from 'src/jadwal/entities/jadwal.entity';
import { Mahasiswa } from 'src/mahasiswa/entities/mahasiswa.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Enroll, Jadwal, Mahasiswa])],
  controllers: [EnrollController],
  providers: [EnrollService],
})
export class EnrollModule {}
