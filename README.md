# Su(a) Casa — inscripción a actividades

Aplicación web móvil para inscribir personas en las actividades de **Dealer Meeting 27**. La interfaz usa la gráfica provista, permite alternar entre español, portugués e inglés y aplica los cupos del Excel en el servidor.

## Incluye

- Selector global ES / PT / EN, con interfaz y nombres de actividades traducidos.
- Campo para el nombre y apellido completos de **la persona que participará**, aunque quien usa el teléfono esté inscribiendo a otra persona.
- Las 16 combinaciones de actividad y horario del Excel, de 08:00 a 11:00.
- Cupos de 20, 15 o 10 personas según la planilla.
- Actualización automática cada 8 segundos y al volver a la pestaña.
- Confirmación antes de reservar.
- Bloqueo transaccional para impedir sobrecupos cuando dos personas intentan tomar el último lugar.
- Una sola actividad por persona y horario, garantizada también por la base de datos.
- “Sin cupo / Sem vagas / Full” cuando no quedan lugares.
- Historial local de inscripciones hechas desde el mismo celular y cancelación mediante token privado.
- Diseño responsive, accesible y alineado con la imagen verde/ámbar entregada.

## Requisitos

- Node.js 20 o superior.
- Una base PostgreSQL. En Netlify puede utilizarse Netlify DB/Neon.
- Netlify CLI para ejecutar el sitio estático y las Functions juntas de forma local. La única dependencia de producción es `pg`.

## Puesta en marcha

```bash
npm install
cp .env.example .env
# Editar .env con la conexión real
npm run db:migrate
npx netlify dev
```

Abrir `http://localhost:8888`.

## Despliegue en Netlify

1. Subir este proyecto a un repositorio Git.
2. Crear un sitio nuevo en Netlify enlazado al repositorio.
3. Aprovisionar Netlify DB o definir `NETLIFY_DATABASE_URL`/`DATABASE_URL`.
4. Ejecutar `database/001_schema_and_seed.sql` una vez sobre la base.
5. Desplegar. `netlify.toml` ya configura build, publicación, Functions y ruta `/api/*`.

## Modelo de seguridad y concurrencia

La reserva abre una transacción y bloquea el horario seleccionado con `SELECT ... FOR UPDATE`. Dentro del bloqueo vuelve a contar las reservas activas y solo inserta si existe capacidad. Además, un índice único parcial sobre persona normalizada + horario impide que la misma persona se anote simultáneamente en dos actividades del mismo horario, incluso si las solicitudes llegan a dos Functions distintas.

El token para cancelar se genera de forma criptográfica. El navegador conserva el token original; PostgreSQL guarda solo su SHA-256. Por eso una inscripción solo puede cancelarse desde el dispositivo que conserva esa credencial.

## Datos cargados desde `Actividades.xlsx`

- Treino Funcional: 08:00, 09:00, 10:00 y 11:00 — cupo 20.
- Workshop - Coquetelaria: 09:00 y 11:00 — cupo 20.
- Consultoria de Imagem Pessoal: 08:00, 09:00, 10:00 y 11:00 — cupo 10.
- Workshop - Geléia: 09:00 y 11:00 — cupo 10. Se quitó el signo de pregunta del original.
- Spa dos Pés: 08:00, 09:00, 10:00 y 11:00 — cupo 15.

## Estructura

- `public/`: aplicación web móvil sin framework ni etapa de compilación.
- `netlify/functions/`: lectura de cupos, alta y cancelación.
- `database/001_schema_and_seed.sql`: esquema, restricciones y carga inicial.
- `public/assets/dealer-meeting-27.png`: gráfica entregada.
- `test/`: pruebas unitarias de normalización y validación.

La página administrativa con contraseña y exportación de inscriptos queda deliberadamente fuera de esta entrega; la estructura de datos ya permite agregarla como siguiente módulo.
