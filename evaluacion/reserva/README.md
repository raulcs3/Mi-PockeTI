# ¿Qué pasó con 50 llamadas nuevas?

[English](README.en.md) · [Frases y resultados](resultados.csv) · [Volver a Mi PockeTI](../../README.md)

> «Abro cualquier web salvo la del proveedor que se queda cargando hasta que da error».

Es la llamada 39. La app no abrió ninguna guía. Yo habría empezado preguntando si otra persona de la oficina podía entrar en esa misma web.

| Al pulsar «Guiarme en la llamada» en RC15 | Casos |
| --- | ---: |
| Abrió la guía que esperaba | 39 |
| Abrió una distinta | 10 |
| Ofreció varias alternativas | 0 |
| No sugirió ninguna | 1 |

## Qué revisaría primero

- **Caso 46, aviso de inicio de sesión.** La app eligió la guía general de verificación en dos pasos. Esperaba la específica de solicitudes que la persona no reconoce. Aquí merece la pena revisar la prioridad antes de tocar nada más.
- **Caso 1, carpeta compartida.** La persona ya había abierto el documento y podía guardarlo en el escritorio. La guía de acceso a la carpeta se queda corta. Quería comprobar por qué no podía guardar allí.
- **Caso 37, escáner.** El escaneo terminó bien. Lo que faltaba era localizar el archivo. La app se quedó con la guía del escáner.

## Cómo hice la prueba

1. Partí de la versión RC15 ya entregada. Con ayuda de Codex preparé [50 frases ficticias en español y la guía que esperaba en cada una](https://github.com/raulcs3/Mi-PockeTI/blob/49fbbc897e319d3de3d4b6fda70ebed615beb1dc/evaluacion/reserva/casos.txt). Guardé esa lista en Git antes de ejecutar la prueba. Los temas ya existían, la redacción era nueva.
2. Extraje la interfaz web de la APK y la abrí en Chrome sin conexión. Playwright escribió cada frase desde Inicio, pulsó el botón de llamada y registró el identificador de la guía o las alternativas. Sin Qwen. La demo pública tiene otras reglas.
3. Conté como acierto directo solo el identificador previsto. Una guía más general cuenta como fallo aunque pudiera ayudar. Dejé las 50 respuestas tal como salieron.

Los [147 de 150 anteriores](../rc15/README.md) corresponden a frases que usé para ajustar las reglas. Las cifras se presentan por separado. Estas 50 tampoco son llamadas de clientes ni tienen revisión externa. Solo mido el primer paso. Para medir cuántas incidencias se resuelven tendría que seguirlas hasta el cierre.

Desde la raíz del proyecto puedes verificar el orden, las etiquetas y el recuento con Python 3.9 o posterior.

```sh
python evaluacion/reserva/recontar.py
```

Para repetir la clasificación hace falta la APK privada de RC15. Su SHA-256 es `1b225c11df0dbabdd3afd92476f8e1fa731b16bdd2c1123eccd3a7456971e952`.
