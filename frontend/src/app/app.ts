import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TurnosService } from './services/turnos.service';
import { Turno } from './models/turno.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('frontend');

  nombreCliente = '';
  tipoTramite = '';
  prioridad = 'normal';

  turnos = signal<Turno[]>([]);
  siguienteTurno = signal<Turno | null>(null);
  mensajeError = signal<string>('');
  modoOscuro = signal<boolean>(false);

  constructor(private turnosService: TurnosService) { }

  ngOnInit() {
    this.cargarTurnos();
    const temaGuardado = localStorage.getItem('modoOscuro');
    if (temaGuardado) {
      this.modoOscuro.set(temaGuardado === 'true');
    }
  }

  cambiarTema() {
    this.modoOscuro.set(!this.modoOscuro());
    localStorage.setItem('modoOscuro', this.modoOscuro().toString());
  }

  cargarTurnos() {
    this.turnosService.obtenerTurnos().subscribe({
      next: (data) => {
        this.turnos.set(data);
        this.mensajeError.set('');
      },
      error: (error) => {
        console.error('Error al cargar turnos', error);
        this.mensajeError.set('Error al cargar los turnos. Por favor, verifique la conexion con el servidor.');
      }
    });
  }

  agregarTurno() {
    if (!this.nombreCliente.trim()) {
      this.mensajeError.set('El nombre del cliente es requerido');
      return;
    }

    if (!this.tipoTramite.trim()) {
      this.mensajeError.set('El tipo de tramite es requerido');
      return;
    }

    const nuevoTurno = {
      nombreCliente: this.nombreCliente.trim(),
      tipoTramite: this.tipoTramite.trim(),
      prioridad: this.prioridad
    };

    this.turnosService.crearTurno(nuevoTurno).subscribe({
      next: (turno) => {
        this.nombreCliente = '';
        this.tipoTramite = '';
        this.prioridad = 'normal';
        this.mensajeError.set('');
        this.cargarTurnos();
      },
      error: (error) => {
        console.error('Error al crear turno', error);
        this.mensajeError.set('Error al crear el turno. Por favor, intente nuevamente.');
      }
    });
  }

  atenderSiguiente() {
    this.turnosService.obtenerSiguiente().subscribe({
      next: (turno) => {
        if (turno) {
          this.siguienteTurno.set(turno);
          this.mensajeError.set('');
          this.cargarTurnos();
        } else {
          this.mensajeError.set('No hay turnos pendientes para atender');
          this.siguienteTurno.set(null);
        }
      },
      error: (error) => {
        console.error('Error al obtener siguiente turno', error);
        this.mensajeError.set('Error al obtener el siguiente turno. Por favor, intente nuevamente.');
      }
    });
  }
}
