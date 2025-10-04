import { IsNotEmpty, IsString, Length } from 'class-validator';
export class CreateDosenDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'NIP tidak boleh kosong.' })
  @IsString()
  @Length(10, 15)
  nip: string;
}
