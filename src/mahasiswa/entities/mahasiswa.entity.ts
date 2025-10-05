import { Enroll } from 'src/enroll/entities/enroll.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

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

  @OneToMany(()=>Enroll, (enroll)=>enroll.mahasiswa)
  enrolls:Enroll[];

  constructor(mahasiswa: Partial<Mahasiswa>) {
    Object.assign(this, mahasiswa);
  }
}
