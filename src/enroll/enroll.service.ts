import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateEnrollDto } from './dto/create-enroll.dto';
import { UpdateEnrollDto } from './dto/update-enroll.dto';
import { Enroll } from './entities/enroll.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Mahasiswa } from 'src/mahasiswa/entities/mahasiswa.entity';
import { Jadwal } from 'src/jadwal/entities/jadwal.entity';

@Injectable()
export class EnrollService {
  constructor(
    @InjectRepository(Enroll)
    private readonly enrollsRepository: Repository<Enroll>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createEnrollDto: CreateEnrollDto) {
    const enroll = new Enroll({});

    if (createEnrollDto.mahasiswa_id) {
      enroll.mahasiswa = { id: createEnrollDto.mahasiswa_id } as Mahasiswa;
    }

    if (createEnrollDto.jadwal_id) {
      enroll.jadwal = { id: createEnrollDto.jadwal_id } as Jadwal;
    }
    try {
      const status = await this.entityManager.save(enroll);
      return status;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Gagal menyimpan data. Terjadi kesalahan pada database.',
      );
    }
  }

  async findAll() {
    return this.enrollsRepository.find({
      relations: ['jadwal', 'jadwal.dosen', 'jadwal.matakuliah', 'mahasiswa'],
    });
  }

  async findOne(id: number) {
    const dosen = await this.enrollsRepository.findOne({
      where: { id },
      relations: ['jadwal', 'jadwal.dosen', 'jadwal.matakuliah', 'mahasiswa'],
    });
    if (!dosen) {
      throw new NotFoundException(
        `Enrollment dengan ID ${id} tidak ditemukan.`,
      );
    }
    return dosen;
  }

  async update(id: number, updateEnrollDto: UpdateEnrollDto) {
    const enroll = await this.enrollsRepository.findOneBy({ id });
    
        if (!enroll) {
          throw new NotFoundException(`enroll dengan ID ${id} tidak ditemukan.`);
        }
    
        Object.assign(enroll, updateEnrollDto);
    
        if (updateEnrollDto.mahasiswa_id) {
          enroll.mahasiswa = { id: updateEnrollDto.mahasiswa_id } as Mahasiswa;
        }
    
        if (updateEnrollDto.jadwal_id) {
          enroll.jadwal = { id: updateEnrollDto.jadwal_id } as Jadwal;
        }
    
        await this.enrollsRepository.save(enroll);
    
        return enroll;
  }

  async remove(id: number) {
    const result = await this.enrollsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Enrollment dengan ID ${id} tidak ditemukan.`);
    }
    return `Berhasil menghapus Enrollment dengan id:${id}. `;
  }
}
