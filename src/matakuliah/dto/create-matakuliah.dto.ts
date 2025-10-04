import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';
export class CreateMatakuliahDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  sks: number;
}
