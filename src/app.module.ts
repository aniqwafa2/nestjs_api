import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { DosenModule } from './dosen/dosen.module';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { JadwalModule } from './jadwal/jadwal.module';
import { EnrollModule } from './enroll/enroll.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule, DosenModule, MatakuliahModule, MahasiswaModule, JadwalModule, EnrollModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
