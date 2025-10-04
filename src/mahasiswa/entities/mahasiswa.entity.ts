import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Mahasiswa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10, unique: true })
  nim: string;

  @Column()
  name: string;

  @Column()
  class: string;

  constructor(mahasiswa: Partial<Mahasiswa>) {
    Object.assign(this, mahasiswa);
  }
}
