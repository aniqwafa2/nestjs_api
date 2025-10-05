import { Dosen } from 'src/dosen/entities/dosen.entity';
import { Enroll } from 'src/enroll/entities/enroll.entity';
import { Matakuliah } from 'src/matakuliah/entities/matakuliah.entity';
import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Jadwal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  day: string;

  @Column()
  start_time: string;

  @Column()
  end_time: string;

  @Column()
  room: string;

  @ManyToOne(() => Dosen, (dosen) => dosen.jadwals)
  @JoinColumn({ name: 'dosen_id' })
  dosen: Dosen;

  @ManyToOne(() => Matakuliah, (matakuliah) => matakuliah.jadwals)
  @JoinColumn({ name: 'matakuliah_id' })
  matakuliah: Matakuliah;

  @OneToMany(() => Enroll, (enroll) => enroll.jadwal)
  enrolls: Enroll[];

  constructor(jadwal: Partial<Jadwal>) {
    Object.assign(this, jadwal);
  }
}
