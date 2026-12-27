# Mi PockeTI

[English](README.en.md) · [Raúl Corral Sánchez](https://github.com/raulcs3) · Android y Windows · RC15

**Una guía para tener a mano mientras atiendes una llamada de soporte informático.**

[![Diagnóstico, historial de incidencias y herramientas de Mi PockeTI](capturas/portada.png)](https://raulcs3.github.io/Mi-PockeTI/)

[**Escribe tu propio ejemplo**](https://raulcs3.github.io/Mi-PockeTI/) · [Ver vídeo de 28 s](https://raulcs3.github.io/Mi-PockeTI/#video) · [Comparar prompts](https://raulcs3.github.io/Mi-PockeTI/pruebas.html)

## Por qué hice esta app

Cuando alguien me llama porque no puede guardar un documento, lo último que necesita es que le pregunte si tiene permisos de escritura en una unidad de red. Me resulta mucho más útil preguntarle **«¿Qué mensaje te sale al guardar?»**.

Quería tener en el móvil dos cosas bien separadas. Por un lado, qué le puedo preguntar a esa persona. Por otro, qué me toca comprobar a mí en Windows y hasta dónde puedo llegar como técnico de primer nivel.

Hubo una prueba que me dejó claro que tenía que cambiar la app. En una llamada de ejemplo, la propia guía me proponía preguntarle al usuario si se llegaba al servidor. Esa comprobación me correspondía a mí.

## Pruébala en un minuto

Abre la [demo](https://raulcs3.github.io/Mi-PockeTI/) y prueba a escribir «No puedo guardar el presupuesto». Luego añade «me sale acceso denegado». Verás que cambia el primer paso. Si ya me has dicho qué aviso te sale, ¿para qué te lo voy a volver a preguntar?

Puedes escribir tu propia frase o elegir uno de estos cinco ejemplos. Las [reglas de la demo](docs/reglas.js) funcionan en el navegador, sin conectar con Qwen. También dejé [20 pruebas](evaluacion/demo.test.cjs) para comprobar qué guía abre cada frase. Usa datos inventados. Al recargar se borra la sesión.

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

![El móvil busca la guía y guarda el progreso sin conexión. En Windows, Qwen puede sugerir un paso que la app valida. El técnico decide.](capturas/arquitectura.svg)

- **En el móvil**, unas reglas locales interpretan la frase y buscan una guía entre 215. Cuando hay varias posibilidades, puedo elegir. Las respuestas deciden el siguiente paso. Esto funciona sin Internet y con el PC apagado.
- **En Windows**, puedo usar Ollama y Qwen para elegir una comprobación entre varias opciones. La app valida la elección y muestra el texto de la guía. El modelo no ejecuta comandos en el equipo del cliente.
- **Al cerrar**, le pregunto a la persona si ha podido hacer lo que necesitaba. Si hay que pedir permiso o pasar el caso a otro compañero, el resumen recoge lo que hemos probado.

## Dos pruebas que me ayudaron a mejorarla

### 1. ¿Entiende lo que me están contando?

«No hay Internet en ninguno de los ordenadores de la clínica» acabó en la guía del programa dental. La palabra *clínica* pesó más que el problema que estaban describiendo.

Probé las mismas 150 frases en dos versiones. La RC14 abrió directamente la guía prevista en **117**. Después de corregir los fallos, la RC15 acertó directamente en **147**. En las otras tres pidió elegir entre varias opciones. Esas frases ya las había usado para ajustar las reglas.

**¿Y con frases que no había usado para corregir la app?** Preparé [50 casos nuevos](evaluacion/reserva/README.md) y dejé apuntado qué guía esperaba antes de probarlos. Acertó a la primera en **39**. En diez eligió otra guía y en uno no propuso ninguna. Por ejemplo, a una persona que ya había escaneado un documento le interesaba saber dónde se había guardado. La app la llevó a comprobar el escáner.

Ambas pruebas miden si la app me orienta al empezar. Para saber si resolví la incidencia tendría que seguir la llamada hasta el final.

[Ver la comparativa](https://raulcs3.github.io/Mi-PockeTI/#resultados) · [Revisar las 150 frases y recalcular las cifras](evaluacion/rc15/README.md)

### 2. ¿Qué pasa si le doy más instrucciones a Qwen?

> «Un correo normal sale bien. Al añadir los planos me dice que supero el máximo permitido».

En el [comparador](https://raulcs3.github.io/Mi-PockeTI/pruebas.html) deja seleccionado **9B** y cambia de **Breve** a **Contexto**. Qwen pasó de comprobar el tamaño del adjunto a descartar todas las opciones. Con **Criterio** volvió a acertar. Guardé las respuestas para poder compararlas sin instalar los modelos.

Comparé tres prompts y dos modelos en 120 casos ficticios. El resultado depende bastante de la prueba. En los primeros 100 casos destacó el modelo de 4B con el prompt de contexto (90/100). En los 20 nuevos, el de 9B con el breve (18/20).

[Explorar las 720 decisiones](https://raulcs3.github.io/Mi-PockeTI/pruebas.html) · [Ver los prompts y repetir la prueba](evaluacion/contrastes/README.md) · [Primer experimento con 16 casos](evaluacion/README.md)

## Qué he hecho yo

Definí los problemas que quería cubrir y cómo debía guiarme la app durante una llamada. La probé en mi móvil y fui cambiando lo que me resultaba incómodo o poco claro. Me apoyé en Codex para programar, preparar las pruebas y documentar los resultados.

**Tecnologías** · JavaScript, Python, Android WebView, Playwright, Ollama y Qwen.

Es un proyecto personal, independiente de Nubentia. Aquí comparto la demo, las capturas y las pruebas. El código completo y la APK siguen siendo privados. Cada empresa tiene sus propios procedimientos y permisos.
