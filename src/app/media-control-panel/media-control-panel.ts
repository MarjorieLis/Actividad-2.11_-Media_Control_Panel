import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-media-control-panel',
  standalone: true,
  templateUrl: './media-control-panel.html',
  styleUrls: ['./media-control-panel.css'],
})
export class MediaControlPanel {
  // ========== Writable Signals - Fuente de la Verdad ==========
  volumen = signal(50);          // Volumen 0-100
  reproduciendo = signal(false); // Estado de reproducción
  tiempoActual = signal(0);      // Tiempo en segundos

  // Variables auxiliares para la lógica de mute
  volumenAntesDeMute = signal(50);
  muteActivo = signal(false);

  // Guardamos el ID del intervalo (motor del tiempo)
  private timerId: ReturnType<typeof setInterval> | null = null;

  // ========== Computed Signals - Estado Derivado ==========

  // Transforma segundos a formato MM:SS
  displayTime = computed(() => {
    const segundos = this.tiempoActual();
    const minutos = Math.floor(segundos / 60);
    const segRestantes = segundos % 60;
    return `${minutos.toString().padStart(2, '0')}:${segRestantes
      .toString()
      .padStart(2, '0')}`;
  });

  // Determina el icono según el nivel de volumen (sin lógica en el HTML)
  volumenIcon = computed(() => {
    const vol = this.volumen();
    if (vol === 0) return '🔇';
    if (vol < 30) return '🔈';
    if (vol < 70) return '🔉';
    return '🔊';
  });

  constructor() {
    // ========== Effect 1: Persistencia / Log del volumen ==========
    effect(() => {
      const volActual = this.volumen();
      console.log('[Effect] Volumen cambiado a:', volActual);

      // Evita errores en entornos donde no existe window/localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('ultimoVolumen', volActual.toString());
      }

      // Explicación técnica:
      // Usamos effect() porque esto es un efecto secundario (mundo exterior):
      // console/localStorage NO forman parte del estado de Angular.
      // Una función normal no se ejecuta automáticamente cuando cambia el signal;
      // effect() sí, y además rastrea dependencias sin suscripciones manuales.
    });

    // ========== Effect 2: Motor de tiempo (setInterval) ==========
    effect((onCleanup) => {
      const isPlaying = this.reproduciendo();

      // Si cambia el estado, limpiamos cualquier intervalo previo
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }

      // Si está reproduciendo, arrancamos el motor
      if (isPlaying) {
        this.timerId = setInterval(() => {
          this.tiempoActual.update((t) => t + 1);
        }, 1000);
      }

      // Limpieza automática si el effect se re-ejecuta o el componente se destruye
      onCleanup(() => {
        if (this.timerId) {
          clearInterval(this.timerId);
          this.timerId = null;
        }
      });
    });
  }

  // ========== Métodos de Control ==========

  togglePlay(): void {
    this.reproduciendo.update((estado) => !estado);
  }

  cambiarVolumen(event: Event): void {
    const input = event.target as HTMLInputElement;
    const nuevoVolumen = parseInt(input.value, 10);
    
    // Si el volumen es > 0 y está muteado, desactivamos mute
    if (nuevoVolumen > 0 && this.muteActivo()) {
      this.muteActivo.set(false);
    }
    
    // Actualizamos el volumen
    this.volumen.set(nuevoVolumen);
  }

  toggleMute(): void {
    if (this.muteActivo()) {
      // Si ya está muteado, restauramos el volumen guardado
      this.volumen.set(this.volumenAntesDeMute());
      this.muteActivo.set(false);
    } else {
      // Guardamos el volumen actual (solo si es > 0)
      const volActual = this.volumen();
      if (volActual > 0) {
        this.volumenAntesDeMute.set(volActual);
      }
      
      // Establecemos volumen a 0 y activamos mute
      this.volumen.set(0);
      this.muteActivo.set(true);
    }
  }

  avanzarTiempo(): void {
    this.tiempoActual.update((tiempo) => tiempo + 1);
  }

  reiniciarTiempo(): void {
    this.tiempoActual.set(0);
  }
}