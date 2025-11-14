import { Controller, Get, Post, Body } from '@nestjs/common';
import { TurnosService } from './turnos.service';
import { CreateTurnoDto } from './dto/create-turno.dto';

@Controller('turnos')
export class TurnosController {
    constructor(private readonly turnosService: TurnosService) { }

    @Post()
    async create(@Body() createTurnoDto: CreateTurnoDto) {
        return await this.turnosService.create(createTurnoDto);
    }

    @Get()
    async findAll() {
        return await this.turnosService.findAll();
    }

    @Get('siguiente')
    async getSiguiente() {
        return await this.turnosService.getSiguiente();
    }
}
