# ¿Qué guía abrirías primero?

[English](README.en.md) · [Las 50 llamadas y sus resultados](control.csv) · [Volver al proyecto](../../README.md)

> «OneDrive indica que no queda espacio de almacenamiento aunque en mi equipo me quedan más de cien gigas».

Es la llamada 11. La app me llevó a comprobar el disco local. Yo habría empezado por la cuota de OneDrive.

## Lo que medí

Para cada frase anoté de antemano qué guía esperaba. Con Playwright abrí en Chrome sin conexión la interfaz web de cada APK y pulsé «Guiarme en la llamada». Solo conté como acierto que se abriera directamente la guía prevista. Ninguna de las dos versiones me pidió elegir entre varias en este lote.

| Versión | Guía prevista | Otra guía | Sin propuesta |
| --- | ---: | ---: | ---: |
| RC15 | 41 | 7 | 2 |
| RC16 | 46 | 4 | 0 |

La RC16 conservó los 41 aciertos y mejoró en cinco casos. Entre ellos, una petición de inicio de sesión que la persona no reconocía y una búsqueda de correo que fallaba aunque el mensaje estuviera a la vista.

## Los cuatro que se me escaparon

| Caso | Esperaba | Se abrió |
| --- | --- | --- |
| 10 | Espacio en disco al actualizar un programa | Windows Update |
| 11 | Cuota de OneDrive | Disco local |
| 13 | Buzón lleno | Correo general |
| 34 | Teclado numérico | Teclado general |

Usé los [primeros 50 ejemplos](../reserva/README.md) y una segunda tanda para ajustar las reglas. Las frases de esta tabla pertenecen a un tercer lote reservado. Son casos inventados en español con ayuda de Codex, sin datos de clientes ni revisión externa. Los temas ya estaban en el catálogo.

El [CSV](control.csv) recoge los identificadores registrados. Cuando no hubo propuesta figura `none`. Para comprobar el recuento desde la raíz del proyecto basta con Python 3.9 o posterior.

```sh
python evaluacion/rc16/recontar.py
```

Para volver a ejecutar el clasificador harían falta las APK privadas. La prueba mide la primera guía que abre la app. No mide la resolución de una incidencia ni el rendimiento de [Qwen](../contrastes/README.md).
