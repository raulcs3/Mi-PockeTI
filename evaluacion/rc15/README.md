# ¿Qué guía abrirías con lo que te cuenta el usuario?

[English](README.en.md) · [Ver las 150 frases](llamadas.csv) · [Volver al proyecto](../../README.md)

> «No hay Internet en ninguno de los ordenadores de la clínica».

Es el caso 36 del tercer lote. La versión anterior interpretó que fallaba el programa dental. Si me llaman por esto, lo primero que necesito saber es a cuántos puestos afecta la caída de Internet. Y en este ejemplo ya me lo han dicho.

Para comprobar si la app había mejorado, pasé las mismas frases por las dos versiones. En cada caso miré qué guía se abría al pulsar **Guiarme en la llamada**. Usé Chrome sin conexión y los archivos web de cada APK. No intervino Qwen.

| Versión | Abrió la guía prevista | La ofreció entre varias | Falló o no la encontró |
| --- | ---: | ---: | ---: |
| RC14 | 117 | 3 | 30 |
| RC15 | 147 | 3 | 0 |

Las tres dudas eran sobre trabajos en la cola de impresión. Prefiero contar esas llamadas aparte porque aún tuve que elegir una opción.

## Qué significan estas cifras

Son tres lotes de 50 frases inventadas para la prueba. En el segundo y el tercero, la versión que estaba preparando acertó a la primera en 47 de 50 en cada lote. Usé los fallos para corregir las reglas y volví a probar las mismas frases. De ahí salen los 147 aciertos directos de la tabla.

Me sirve para comprobar que una corrección sigue funcionando. Para saber cuántas averías se resuelven de verdad tendría que medir cómo acaba cada llamada en un entorno real.

## Compruébalo tú mismo

Desde la raíz del repositorio puedes hacer el recuento con Python 3.9 o posterior.

```sh
python evaluacion/rc15/recontar.py
```

El [CSV](llamadas.csv) incluye la frase, la guía que esperaba, la que se abrió y las opciones de cada versión. Una casilla vacía en ambas columnas de una versión indica que no hubo una guía ni una lista de opciones. El script recalcula los resultados registrados. Para volver a ejecutar el clasificador haría falta la aplicación privada.

Si te interesa cómo influyen los prompts en las respuestas del modelo, [esa prueba está aquí](../contrastes/README.md).
