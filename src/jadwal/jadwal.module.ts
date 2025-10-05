import { Module } from '@nestjs/common';
import { JadwalService } from './jadwal.service';
import { JadwalController } from './jadwal.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dosen } from 'src/dosen/entities/dosen.entity';
import { Jadwal } from './entities/jadwal.entity';
import { Matakuliah } from 'src/matakuliah/entities/matakuliah.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dosen, Jadwal, Matakuliah])],
  controllers: [JadwalController],
  providers: [JadwalService],
})
export class JadwalModule {}
