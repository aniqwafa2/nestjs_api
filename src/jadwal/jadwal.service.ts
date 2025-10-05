import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateJadwalDto } from './dto/create-jadwal.dto';
import { UpdateJadwalDto } from './dto/update-jadwal.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Jadwal } from './entities/jadwal.entity';
import { EntityManager, Repository } from 'typeorm';
import { Dosen } from 'src/dosen/entities/dosen.entity';
import { Matakuliah } from 'src/matakuliah/entities/matakuliah.entity';

@Injectable()
export class JadwalService {
  constructor(
    @InjectRepository(Jadwal)
    private readonly jadwalsRepository: Repository<Jadwal>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createJadwalDto: CreateJadwalDto) {
    const jadwal = new Jadwal(createJadwalDto);

    if (createJadwalDto.dosen_id) {
      jadwal.dosen = { id: createJadwalDto.dosen_id } as Dosen;
    }

    if (createJadwalDto.matakuliah_id) {
      jadwal.matakuliah = { id: createJadwalDto.matakuliah_id } as Matakuliah;
    }
    try {
      const status = await this.entityManager.save(jadwal);
      return status;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Gagal menyimpan data. Terjadi kesalahan pada database.',
      );
    }
  }

  async findAll() {
    return this.jadwalsRepository.find({ relations: ['dosen', 'matakuliah'] });
  }

  async findOne(id: number) {
    const dosen = await this.jadwalsRepository.findOne({
      where: { id },
      relations: ['dosen', 'matakuliah'],
    });
    if (!dosen) {
      throw new NotFoundException(`Jadwal dengan ID ${id} tidak ditemukan.`);
    }
    return dosen;
  }

  async update(id: number, updateJadwalDto: UpdateJadwalDto) {
    const jadwal = await this.jadwalsRepository.findOneBy({ id });

    if (!jadwal) {
      throw new NotFoundException(`Jadwal dengan ID ${id} tidak ditemukan.`);
    }

    Object.assign(jadwal, updateJadwalDto);

    if (updateJadwalDto.dosen_id) {
      jadwal.dosen = { id: updateJadwalDto.dosen_id } as Dosen;
    }

    if (updateJadwalDto.matakuliah_id) {
      jadwal.matakuliah = { id: updateJadwalDto.matakuliah_id } as Matakuliah;
    }

    await this.jadwalsRepository.save(jadwal);

    return jadwal;
  }

  async remove(id: number) {
    const result = await this.jadwalsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`jadwal dengan ID ${id} tidak ditemukan.`);
    }
    return `Berhasil menghapus jadwal dengan id:${id}. `;
  }
}
