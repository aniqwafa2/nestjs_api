import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';
import { EntityManager, Repository } from 'typeorm';
import { Dosen } from './entities/dosen.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class DosenService {
  constructor(
    @InjectRepository(Dosen)
    private readonly dosensRepository: Repository<Dosen>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createDosenDto: CreateDosenDto) {
    const dosen = new Dosen(createDosenDto);
    try {
      const status = await this.entityManager.save(dosen);
      return status;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Gagal menyimpan data. Terjadi kesalahan pada database.',
      );
    }
  }

  async findAll() {
    return this.dosensRepository.find();
  }

  async findOne(id: number) {
    const dosen = await this.dosensRepository.findOne({
      where: { id },
      relations: ['jadwals'],
    });
    if (!dosen) {
      throw new NotFoundException(`Dosen dengan ID ${id} tidak ditemukan.`);
    }
    return dosen;
  }

  async update(id: number, updateDosenDto: UpdateDosenDto) {
    const dosen = await this.dosensRepository.findOneBy({ id });
    if (!dosen) {
      throw new NotFoundException(`Dosen dengan ID ${id} tidak ditemukan.`);
    }
    dosen.name = updateDosenDto.name;
    await this.entityManager.save(dosen);
    return `Berhasil update dosen dengan id:${id}`;
  }

  async remove(id: number) {
    const result = await this.dosensRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Dosen dengan ID ${id} tidak ditemukan.`);
    }
    return `Berhasil menghapus dosen dengan id:${id}. `;
  }
}
