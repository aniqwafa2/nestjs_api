import { Jadwal } from 'src/jadwal/entities/jadwal.entity';
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity()
export class Dosen {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 15, unique: true })
  nip: string;

  @Column()
  name: string;

  @OneToMany(() => Jadwal, (jadwal) => jadwal.dosen)
  jadwals: Jadwal[];

  constructor(dosen: Partial<Dosen>) {
    Object.assign(this, dosen);
  }
}
