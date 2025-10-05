import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { JadwalService } from './jadwal.service';
import { CreateJadwalDto } from './dto/create-jadwal.dto';
import { UpdateJadwalDto } from './dto/update-jadwal.dto';

@Controller('jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Post()
  async create(@Body() createJadwalDto: CreateJadwalDto) {
    return this.jadwalService.create(createJadwalDto);
  }

  @Get()
  async findAll() {
    return this.jadwalService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.jadwalService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateJadwalDto: UpdateJadwalDto) {
    return this.jadwalService.update(+id, updateJadwalDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.jadwalService.remove(+id);
  }
}
