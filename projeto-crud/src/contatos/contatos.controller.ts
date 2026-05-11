import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ContatosService } from './contatos.service';
import { CreateContatoDto } from './dto/create-contato.dto';
import { UpdateContatoDto } from './dto/update-contato.dto';
import { JwtAuthGuard } from '../users/guards/jwt-auth.guard';

@Controller('contatos')
@UseGuards(JwtAuthGuard)
export class ContatosController {
  constructor(private readonly contatosService: ContatosService) {}

  @Post()
  create(@Body() createContatoDto: CreateContatoDto, @Request() req) {
    return this.contatosService.create(req.user.userId, createContatoDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.contatosService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.contatosService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Request() req, @Body() updateContatoDto: UpdateContatoDto) {
    return this.contatosService.update(+id, req.user.userId, updateContatoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.contatosService.remove(+id, req.user.userId);
  }
}
