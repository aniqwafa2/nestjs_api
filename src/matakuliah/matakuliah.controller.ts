import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Controller('matakuliah')
export class MatakuliahController {
  constructor(private readonly matakuliahService: MatakuliahService) {}

  @Post()
  async create(@Body() createMatakuliahDto: CreateMatakuliahDto) {
    return this.matakuliahService.create(createMatakuliahDto);
  }

  @Get()
  async findAll() {
    return this.matakuliahService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.matakuliahService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateMatakuliahDto: UpdateMatakuliahDto) {
    return this.matakuliahService.update(+id, updateMatakuliahDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.matakuliahService.remove(+id);
  }
}
