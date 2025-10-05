import { Module } from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service';
import { MahasiswaController } from './mahasiswa.controller';
import { Mahasiswa } from './entities/mahasiswa.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Enroll } from 'src/enroll/entities/enroll.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Mahasiswa, Enroll])],
  controllers: [MahasiswaController],
  providers: [MahasiswaService],
})
export class MahasiswaModule {}
