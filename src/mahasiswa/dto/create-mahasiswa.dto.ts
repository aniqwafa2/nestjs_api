import { IsString, IsNotEmpty, Length } from 'class-validator';
export class CreateMahasiswaDto {
  @IsNotEmpty()
  @IsString()
  @Length(10, 10)
  nim: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  class:string;

}
