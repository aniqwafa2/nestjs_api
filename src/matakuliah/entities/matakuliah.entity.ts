import { Jadwal } from 'src/jadwal/entities/jadwal.entity';
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity()
export class Matakuliah {
  @PrimaryGeneratedColumn()
  id:number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column('int')
  sks: number;

  @OneToMany(() => Jadwal, (jadwal) => jadwal.matakuliah)
  jadwals: Jadwal[];


  constructor(matakuliah: Partial<Matakuliah>) {
    Object.assign(this, matakuliah);
  }
}
