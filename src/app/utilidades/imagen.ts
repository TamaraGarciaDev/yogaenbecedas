/**
 * Reduce una imagen elegida por el usuario y la devuelve como data URL (JPEG).
 *
 * En la web las imágenes de las novedades se ven pequeñas (como las de Clases),
 * así que no hace falta guardarlas a tamaño completo: así ocupan poco en el navegador
 * y, cuando exista el back, también se subirán más rápido.
 */
export async function reducirImagen(archivo: File, ladoMaximo = 800, calidad = 0.82): Promise<string> {
  const url = URL.createObjectURL(archivo);
  try {
    const imagen = new Image();
    imagen.src = url;
    await imagen.decode();

    const escala = Math.min(1, ladoMaximo / Math.max(imagen.naturalWidth, imagen.naturalHeight));
    const ancho = Math.round(imagen.naturalWidth * escala);
    const alto = Math.round(imagen.naturalHeight * escala);

    const lienzo = document.createElement('canvas');
    lienzo.width = ancho;
    lienzo.height = alto;
    const contexto = lienzo.getContext('2d');
    if (!contexto) {
      throw new Error('El navegador no puede procesar imágenes');
    }

    // Fondo crema por si la imagen tiene transparencias (el JPEG no las admite)
    contexto.fillStyle = '#fefae0';
    contexto.fillRect(0, 0, ancho, alto);
    contexto.drawImage(imagen, 0, 0, ancho, alto);

    return lienzo.toDataURL('image/jpeg', calidad);
  } finally {
    URL.revokeObjectURL(url);
  }
}
