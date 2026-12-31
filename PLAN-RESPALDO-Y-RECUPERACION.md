# Protección y recuperación — Viajes MDQ Control de Equipaje

Este documento describe medidas de continuidad. No cambia el funcionamiento de la aplicación.

## Estado de referencia
- Repositorio: `viajesmdeq-art/viajesmdq-equipaje`
- Rama operativa: `main`
- Copia de código: `respaldo-produccion-2026-12-31`
- Firebase de producción: `viajesmdq-equipaje`
- Firestore: base predeterminada `(default)`, región `southamerica-east1`

## Reglas para no interrumpir la guardería
1. No modificar reglas de Firestore, configuración de sincronización, colecciones ni documentos para configurar respaldos.
2. No restaurar nunca una copia directamente sobre la base activa como primera prueba.
3. Toda restauración de ensayo debe hacerse en una base o proyecto separado y verificarse antes de cualquier cambio operativo.
4. No guardar claves de servicio, tokens ni credenciales dentro del repositorio ni de la aplicación web.
5. No cambiar la rama `main` ni la publicación de GitHub Pages como parte del procedimiento de respaldo.

## Respaldo recomendado de Firestore
La protección prioritaria es programar una copia diaria de Firestore con retención de hasta 14 semanas. La función de copias programadas de Firestore requiere el plan Blaze y genera cargos por almacenamiento y restauración. Google indica que la creación y retención de estas copias no afecta el rendimiento de lecturas y escrituras de la base activa.

Antes de activarla:
- Confirmar que el proyecto seleccionado sea exactamente `viajesmdq-equipaje`.
- Revisar y aceptar el método de facturación y el presupuesto/alertas de costos.
- Confirmar que la base sea `(default)` y la ubicación sea `southamerica-east1`.
- Crear una programación diaria con retención de 14 semanas, si el costo estimado resulta aceptable.

## Copia independiente adicional
Para cubrir también un problema de acceso o pérdida del proyecto principal, planificar una exportación periódica de Firestore a un bucket de Cloud Storage separado y con acceso restringido. La exportación administrada también requiere Blaze, bucket de Cloud Storage y permisos adecuados; genera lecturas por documento y costos de almacenamiento. No habilitarla sin revisar costos y destino.

## Recuperación
- Si falla GitHub Pages, conservar Firebase sin tocar y volver a publicar el código desde la copia estable del repositorio.
- Si hay pérdida o corrupción de datos, primero restaurar la copia en una base nueva/de ensayo.
- Verificar allí bultos, pagos, turnos/cajas e historial.
- Solo después de validar el procedimiento, planificar cualquier cambio hacia producción con ventana de mantenimiento y autorización expresa.

## Pendiente de habilitación
No hay conexión administrativa a Firebase/Google Cloud disponible desde esta sesión. Por eso no se ha activado ninguna programación ni cambiado el plan de facturación. La copia de código sí quedó creada en la rama indicada.
