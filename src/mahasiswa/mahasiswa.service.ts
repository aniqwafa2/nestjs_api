import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { Mahasiswa } from './entities/mahasiswa.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class MahasiswaService {
  constructor(
    @InjectRepository(Mahasiswa)
    private readonly mahasiswasRepository: Repository<Mahasiswa>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    const mahasiswa = new Mahasiswa(createMahasiswaDto);
    try {
      const status = await this.entityManager.save(mahasiswa);
      return status;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Gagal menyimpan data. Terjadi kesalahan pada database.',
      );
    }
  }

  async findAll() {
    return this.mahasiswasRepository.find();
  }

  async findOne(id: number) {
    const mahasiswa = await this.mahasiswasRepository.findOne({
      where: { id },
      relations: [
        'enrolls',
        'enrolls.jadwal',
        'enrolls.jadwal.dosen',
        'enrolls.jadwal.matakuliah',
      ],
    });
    if (!mahasiswa) {
      throw new NotFoundException(`mahasiswa dengan ID ${id} tidak ditemukan.`);
    }
    return mahasiswa;
  }

  async update(id: number, updateMahasiswaDto: UpdateMahasiswaDto) {
    const mahasiswa = await this.mahasiswasRepository.findOneBy({ id });
    if (!mahasiswa) {
      throw new NotFoundException(`mahasiswa dengan ID ${id} tidak ditemukan.`);
    }
    mahasiswa.name = updateMahasiswaDto.name;
    mahasiswa.class = updateMahasiswaDto.class;
    await this.entityManager.save(mahasiswa);
    return `Berhasil update mahasiswa dengan id:${id}`;
  }

  async remove(id: number) {
    const result = await this.mahasiswasRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`mahasiswa dengan ID ${id} tidak ditemukan.`);
    }
    return `Berhasil menghapus mahasiswa dengan id:${id}. `;
  }
}
