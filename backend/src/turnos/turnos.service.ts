import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTurnoDto } from './dto/create-turno.dto';
import { Turno } from './interfaces/turno.interface';

@Injectable()
export class TurnosService {
    constructor(private prisma: PrismaService) { }

    async create(createTurnoDto: CreateTurnoDto) {
        try {
            if (!createTurnoDto.prioridad || !createTurnoDto.nombreCliente || !createTurnoDto.tipoTramite) {
                throw new BadRequestException('Todos los campos son obligatorios');
            }
            const resultado = await this.prisma.turno.create({
                data: {
                    nombreCliente: createTurnoDto.nombreCliente,
                    tipoTramite: createTurnoDto.tipoTramite,
                    prioridad: createTurnoDto.prioridad,
                    fechaCreacion: new Date(),
                },
            });
            return resultado;
        } catch (error) {
            if (error instanceof BadRequestException) {
                throw error;
            } else {
                console.error('Error al crear turno:', error);
                throw error;
            }
        }
    }

    async findAll() {
        try {
            const resultado = await this.prisma.turno.findMany({
                orderBy: {
                    fechaCreacion: 'asc',
                },
            });
            return resultado;
        } catch (error) {
            console.error('Error al obtener turnos:', error);
            throw error;
        }
    }

    async getSiguiente() {
        try {
            const ultimosTresAtendidos = await this.prisma.turno.findMany({
                where: {
                    atendido: true,
                },
                orderBy: {
                    fechaCreacion: 'desc',
                },
                take: 3,
            });

            const urgentesEnUltimosTres = ultimosTresAtendidos.filter(
                turno => turno.prioridad === 'urgente'
            ).length;

            let siguienteTurno: Turno | null = null;

            if (urgentesEnUltimosTres === 0) {
                siguienteTurno = await this.prisma.turno.findFirst({
                    where: {
                        atendido: false,
                    },
                    orderBy: {
                        fechaCreacion: 'asc',
                    },
                });
            } else {
                siguienteTurno = await this.prisma.turno.findFirst({
                    where: {
                        prioridad: 'urgente',
                        atendido: false,
                    },
                    orderBy: {
                        fechaCreacion: 'asc',
                    },
                });

                if (!siguienteTurno) {
                    siguienteTurno = await this.prisma.turno.findFirst({
                        where: {
                            prioridad: 'normal',
                            atendido: false,
                        },
                        orderBy: {
                            fechaCreacion: 'asc',
                        },
                    });
                }
            }

            if (siguienteTurno) {
                siguienteTurno = await this.prisma.turno.update({
                    where: {
                        id: siguienteTurno.id,
                    },
                    data: {
                        atendido: true,
                    },
                });
            }

            if (siguienteTurno === null) {
                return ({ mensaje: 'No hay turnos disponibles' });
            }
            return siguienteTurno;
        } catch (error) {
            console.error('Error al obtener siguiente turno:', error);
            throw error;
        }
    }
}
