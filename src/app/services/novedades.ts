import { computed, Service, signal } from '@angular/core';

export interface Novedad {
  id: string;
  titulo: string;
  fecha: string; // formato AAAA-MM-DD
  subtitulo?: string;
  contenido: string;
  /** Imagen en formato data URL (ya reducida de tamaño) */
  imagen?: string;
}

/** Datos que se rellenan en el formulario de "Añadir novedad" */
export type NuevaNovedad = Omit<Novedad, 'id'>;

/**
 * Publicaciones de ejemplo, escritas en el código.
 * Cuando exista el back, todas las novedades vendrán de allí y esta lista desaparecerá.
 */
const NOVEDADES: Novedad[] = [
  {
    id: 'nuevo-horario-otono',
    titulo: 'Nuevo horario de otoño',
    fecha: '2026-10-10',
    subtitulo: 'Ya están disponibles los horarios de las clases para esta temporada.',
    contenido: 'Texto completo de la publicación sobre el nuevo horario de otoño.',
  },
  {
    id: 'taller-respiracion',
    titulo: 'Taller de respiración',
    fecha: '2026-09-25',
    subtitulo: 'Un taller especial para aprender técnicas de pranayama.',
    contenido: 'Texto completo de la publicación sobre el taller de respiración.',
  },
  {
    id: 'bienvenida',
    titulo: 'Bienvenidos a Yoga en Becedas',
    fecha: '2026-09-01',
    subtitulo: 'Estrenamos página web.',
    contenido: 'Texto completo de la publicación de bienvenida.',
  },
];

/**
 * Novedades publicadas desde la zona privada.
 * De momento se guardan en el navegador (localStorage), así que solo las ve quien las publicó
 * y en ese mismo navegador. Cuando exista el back, leerGuardadas/guardar se sustituirán
 * por llamadas al servidor y el resto de la web no tendrá que cambiar.
 */
const CLAVE = 'yogaenbecedas:novedades';

@Service()
export class NovedadesService {
  private readonly _publicadas = signal<Novedad[]>(leerGuardadas());

  /** Las publicadas desde la zona privada, de la última a la primera */
  readonly publicadas = this._publicadas.asReadonly();

  /** Todas las novedades, de la más reciente a la más antigua */
  readonly todas = computed(() =>
    [...this._publicadas(), ...NOVEDADES].sort((a, b) => b.fecha.localeCompare(a.fecha)),
  );

  constructor() {
    // Si se publica en otra pestaña (la de la zona privada), esta se actualiza sola
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (evento) => {
        if (evento.key === CLAVE) {
          this._publicadas.set(leerGuardadas());
        }
      });
    }
  }

  /**
   * Guarda una novedad nueva y la devuelve con su id.
   * Lanza un error si no cabe en el almacenamiento del navegador (imágenes muy pesadas).
   */
  publicar(datos: NuevaNovedad): Novedad {
    const novedad: Novedad = { id: crearId(datos.titulo), ...datos };
    const lista = [novedad, ...this._publicadas()];
    guardar(lista);
    this._publicadas.set(lista);
    return novedad;
  }

  eliminar(id: string): void {
    const lista = this._publicadas().filter((novedad) => novedad.id !== id);
    guardar(lista);
    this._publicadas.set(lista);
  }
}

function leerGuardadas(): Novedad[] {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Novedad[]) : [];
  } catch {
    return [];
  }
}

function guardar(lista: Novedad[]): void {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

/** "Taller de Respiración" → "taller-de-respiracion-lx3k9a" (el final evita repetidos) */
function crearId(titulo: string): string {
  const base = titulo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return `${base || 'novedad'}-${Date.now().toString(36)}`;
}
