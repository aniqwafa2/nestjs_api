import { IsNotEmpty, IsNumber, IsString, Matches } from 'class-validator';

export class CreateJadwalDto {
  @IsNotEmpty()
  @IsString()
  day!: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'start_time must be in HH:MM format.',
  })
  start_time!: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'end_time must be in HH:MM format.',
  })
  end_time!: string;

  @IsNotEmpty()
  @IsString()
  room!: string;

  @IsNotEmpty()
  @IsNumber()
  dosen_id!: number;

  @IsNotEmpty()
  @IsNumber()
  matakuliah_id!: number;
}
