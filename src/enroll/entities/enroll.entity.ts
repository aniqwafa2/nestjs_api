import { Jadwal } from 'src/jadwal/entities/jadwal.entity';
import { Mahasiswa } from 'src/mahasiswa/entities/mahasiswa.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Enroll {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Mahasiswa, (mahasiswa) => mahasiswa.enrolls, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'mahasiswa_id' })
  mahasiswa: Mahasiswa;

  @ManyToOne(() => Jadwal, (jadwal) => jadwal.enrolls, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'jadwal_id' })
  jadwal: Jadwal;

  constructor(enroll: Partial<Enroll>) {
    Object.assign(this, enroll);
  }
}
