import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Matakuliah {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column('int')
  sks: number;

  constructor(matakuliah: Partial<Matakuliah>) {
    Object.assign(this, matakuliah);
  }
}
