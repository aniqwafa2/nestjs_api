import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateEnrollDto {
  @IsNotEmpty()
  @IsNumber()
  mahasiswa_id!: number;

  @IsNotEmpty()
  @IsNumber()
  jadwal_id!: number;
}
