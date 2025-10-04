import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Matakuliah } from './entities/matakuliah.entity';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class MatakuliahService {
  constructor(
    @InjectRepository(Matakuliah)
    private readonly matakuliahsRepository: Repository<Matakuliah>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createMatakuliahDto: CreateMatakuliahDto) {
    const matakuliah = new Matakuliah(createMatakuliahDto);
        try {
          const status = await this.entityManager.save(matakuliah);
          return status;
        } catch (error) {
          console.error(error);
          throw new InternalServerErrorException(
            'Gagal menyimpan data. Terjadi kesalahan pada database.',
          );
        }
  }

 async findAll() {
    return this.matakuliahsRepository.find();
  }

  async findOne(id: number) {
    const matakuliah = await this.matakuliahsRepository.findOne({ where: { id } });
        if (!matakuliah) {
          throw new NotFoundException(`matakuliah dengan ID ${id} tidak ditemukan.`);
        }
        return matakuliah;
  }

  async update(id: number, updateMatakuliahDto: UpdateMatakuliahDto) {
    const matakuliah = await this.matakuliahsRepository.findOneBy({ id });
    if (!matakuliah) {
      throw new NotFoundException(`matakuliah dengan ID ${id} tidak ditemukan.`);
    }
    matakuliah.name = updateMatakuliahDto.name;
    matakuliah.sks = updateMatakuliahDto.sks;
    await this.entityManager.save(matakuliah);
    return `Berhasil update matakuliah dengan id:${id}`;
  }

  async remove(id: number) {
    const result = await this.matakuliahsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Matakuliah dengan ID ${id} tidak ditemukan.`);
    }
    return `Berhasil menghapus Matakuliah dengan id:${id}. `;
  }
}
