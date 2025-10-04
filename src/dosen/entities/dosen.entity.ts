import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Dosen {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 15, unique: true })
  nip: string;

  @Column()
  name: string;

  
  constructor(dosen: Partial<Dosen>) {
    Object.assign(this, dosen);
  }
}
