# Mi PockeTI

[English](README.en.md) · [Raúl Corral Sánchez](https://github.com/raulcs3) · Android y Windows · RC15

**Una guía para tener a mano mientras atiendes una llamada de soporte informático.**

[![Diagnóstico, historial de incidencias y herramientas de Mi PockeTI](capturas/portada.png)](https://raulcs3.github.io/Mi-PockeTI/)

[**Prueba una llamada**](https://raulcs3.github.io/Mi-PockeTI/) · [Ver vídeo de 28 s](https://raulcs3.github.io/Mi-PockeTI/#video) · [Comparar prompts](https://raulcs3.github.io/Mi-PockeTI/pruebas.html)

## Por qué hice esta app

Cuando alguien me llama porque no puede guardar un documento, lo último que necesita es que le pregunte si tiene permisos de escritura en una unidad de red. Me resulta mucho más útil preguntarle **«¿Qué mensaje te sale al guardar?»**.

Quería tener en el móvil dos cosas bien separadas. Por un lado, qué le puedo preguntar a esa persona. Por otro, qué me toca comprobar a mí en Windows y hasta dónde puedo llegar como técnico de primer nivel.

Hubo una prueba que me dejó claro que tenía que cambiar la app. En una llamada de ejemplo, la propia guía me proponía preguntarle al usuario si se llegaba al servidor. Esa comprobación me correspondía a mí.

## Pruébala en un minuto

En la [demo](https://raulcs3.github.io/Mi-PockeTI/) tienes cinco llamadas ficticias. Puedes cambiar de una a otra, corregir una respuesta y copiar el resumen. Si recargas la página, empiezas de cero.

| Lo que te cuentan | En qué me fijaría |
| --- | --- |
| [«La carpeta abre, pero no me deja guardar».](https://raulcs3.github.io/Mi-PockeTI/#save) | Si solo se ha podido guardar una copia temporal, dejo el caso pendiente. |
| [«Me da error al descomprimir el ZIP».](https://raulcs3.github.io/Mi-PockeTI/#zip) | Antes de probar nada, compruebo si esperaba ese archivo y conoce su origen. |
| [«Ayer entraba y hoy me sale acceso denegado».](https://raulcs3.github.io/Mi-PockeTI/#folder) | Ya sé que antes funcionaba. Compruebo si falla el acceso directo. |
| [«No encuentro un correo de ayer».](https://raulcs3.github.io/Mi-PockeTI/#mail) | Si aparece en la web, reviso dónde está buscando Outlook. |
| [«No se ve el segundo monitor».](https://raulcs3.github.io/Mi-PockeTI/#screen) | Primero aclaro si queda alguna pantalla con imagen. |

## Cuando se corta la llamada

Si tengo que dejar algo a medias, quiero poder retomarlo sin hacerle repetir al usuario toda la historia. En la app puedo guardar lo que ya he comprobado, buscar cómo resolví algo parecido y preparar un resumen para el sistema de incidencias que use la empresa.

| Lo que compruebo yo | Lo que queda pendiente | Cuánto espacio queda |
| :---: | :---: | :---: |
| <img src="capturas/zip-es.png" width="226" alt="Comprobación de la ruta para extraer un ZIP"> | <img src="capturas/cases-es.png" width="226" alt="Listado de incidencias pendientes y resueltas"> | <img src="capturas/disk-es.png" width="226" alt="Ejemplo de espacio en disco con 12 GB disponibles de 500 GB"> |

También dejé a mano [las herramientas de consulta](capturas/tools-es.png). Por ejemplo, si me dicen que quedan 12 GB libres, puedo calcular en un momento qué parte del disco ocupan. Las capturas son de la interfaz móvil en Chrome con datos de prueba.

## Cómo funciona por dentro

- **En el móvil**, unas reglas locales interpretan la frase y buscan una guía entre 215. Cuando hay varias posibilidades, puedo elegir. Las respuestas deciden el siguiente paso. Esto funciona sin Internet y con el PC apagado.
- **En Windows**, puedo usar Ollama y Qwen para elegir una comprobación entre varias opciones. La app valida la elección y muestra el texto de la guía. El modelo no ejecuta comandos en el equipo del cliente.
- **Al cerrar**, le pregunto a la persona si ha podido hacer lo que necesitaba. Si hay que pedir permiso o pasar el caso a otro compañero, el resumen recoge lo que hemos probado.

## Dos pruebas que me ayudaron a mejorarla

### 1. ¿Entiende lo que me están contando?

«No hay Internet en ninguno de los ordenadores de la clínica» acabó en la guía del programa dental. La palabra *clínica* pesó más que el problema que estaban describiendo.

Probé las mismas 150 frases en dos versiones. La RC14 abrió directamente la guía prevista en **117**. Después de corregir los fallos, la RC15 acertó directamente en **147**. En las otras tres pidió elegir entre varias opciones. Son ejemplos que usé para ajustar las reglas. Sigue pendiente medir qué ocurre con llamadas reales.

[Ver la comparativa](https://raulcs3.github.io/Mi-PockeTI/#resultados) · [Revisar las 150 frases y recalcular las cifras](evaluacion/rc15/README.md)

### 2. ¿Qué pasa si le doy más instrucciones a Qwen?

> «Un correo normal sale bien. Al añadir los planos me dice que supero el máximo permitido».

En el caso 5, Qwen 3.5 9B eligió mirar el tamaño del adjunto. Añadí más instrucciones y pasó a contestar que ninguna opción encajaba. Al cambiar el criterio para dar esa respuesta, volvió a acertar.

Comparé tres prompts y dos modelos en 120 casos ficticios. El resultado depende bastante de la prueba. En los primeros 100 casos destacó el modelo de 4B con el prompt de contexto (90/100). En los 20 nuevos, el de 9B con el breve (18/20).

[Explorar las 720 decisiones](https://raulcs3.github.io/Mi-PockeTI/pruebas.html) · [Ver los prompts y repetir la prueba](evaluacion/contrastes/README.md) · [Primer experimento con 16 casos](evaluacion/README.md)

## Qué he hecho yo

Definí los problemas que quería cubrir y cómo debía guiarme la app durante una llamada. La probé en mi móvil y fui cambiando lo que me resultaba incómodo o poco claro. Me apoyé en Codex para programar, preparar las pruebas y documentar los resultados.

**Tecnologías** · JavaScript, Python, Android WebView, Playwright, Ollama y Qwen.

Es un proyecto personal, independiente de Nubentia. Aquí comparto la demo, las capturas y las pruebas. El código completo y la APK siguen siendo privados. Cada empresa tiene sus propios procedimientos y permisos.
