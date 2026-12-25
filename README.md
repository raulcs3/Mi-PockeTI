# Mi PockeTI

[English](README.en.md) · [Perfil de Raúl](https://github.com/raulcs3)

**Asistente de bolsillo para llamadas de soporte informático de primer nivel.** Android y Windows · Español e inglés · Proyecto personal de [Raúl Corral Sánchez](https://github.com/raulcs3).

[**Probar tres llamadas en el navegador →**](https://raulcs3.github.io/Mi-PockeTI/)　·　[Comparar dos modelos y tres prompts](https://raulcs3.github.io/Mi-PockeTI/pruebas.html)

> «Solo me pasa a mí. Me sale acceso denegado en la carpeta compartida. Ayer entraba.»

Esa frase ya responde a dos preguntas. Mi PockeTI recoge las pistas y ayuda al técnico a comprobar si falla el acceso directo o si hay que pedir una revisión de permisos. La persona que llama no tiene que saber qué es una ruta de red.

## Así se usa

| Buscar un mensaje en Outlook | Detectar otra pantalla | Recuperar una solución |
| :---: | :---: | :---: |
| <img src="capturas/rc10-correo.png" width="236" alt="Búsqueda en todo el buzón tras revisar los filtros"> | <img src="capturas/rc10-monitor.png" width="236" alt="Comprobación de una pantalla ausente en Windows"> | <img src="capturas/rc9-similar.png" width="236" alt="Un caso anterior se consulta sin interrumpir la llamada"> |

Capturas de la interfaz móvil en Chrome con datos simulados. La demo pública ofrece versiones abreviadas de tres recorridos sin introducir información personal.

## Cómo funciona

- **Durante la llamada.** Reglas locales identifican el síntoma y proponen una aclaración cuando hay varias interpretaciones. Se separa la pregunta al cliente de las comprobaciones del técnico.
- **Al terminar.** El usuario confirma si pudo completar su tarea. Si la incidencia continúa, el técnico puede conservar el avance y preparar un resumen. Una solución anterior sirve de referencia y requiere comprobar el contexto.
- **En Windows.** Un módulo opcional utiliza Ollama y Qwen para elegir una referencia. La salida tiene un esquema definido y se comprueba antes de mostrar la instrucción de la guía. Las llamadas guiadas funcionan sin el PC.

## Cuándo el asistente deja de ayudar

> «Un correo normal sale bien. Al añadir los planos me dice que supero el máximo permitido.»

En esta prueba, Qwen 3.5 9B eligió comprobar el tamaño de los adjuntos. Con una instrucción más larga, descartó la consulta. Al aclarar cuándo debía abstenerse, recuperó el paso correcto.

Comparé **Qwen 3 4B Instruct y Qwen 3.5 9B** en 120 consultas ficticias. En los 100 casos iniciales, la mejor combinación fue 4B con el prompt de contexto (90/100). En los 20 nuevos, fue 9B con el breve (18/20). El cambio de resultado merece una prueba más amplia antes de elegir modelo.

[**Explorar los 720 resultados →**](https://raulcs3.github.io/Mi-PockeTI/pruebas.html) · [Revisar el método, el código y los fallos](evaluacion/contrastes/README.md)

## Otras pruebas

De 100 variantes de frases reservadas para una primera prueba, **84** abrieron la guía prevista, **7** ofrecieron las opciones esperadas y **9** fallaron. Tras las correcciones, la batería de 500 frases dio 469 coincidencias directas y 31 aclaraciones. Son pruebas de clasificación con ejemplos ficticios. No miden cuántos problemas se resuelven en una empresa.

En una [primera comparación independiente de prompts](evaluacion/README.md), el modelo acertó 13 de 16 selecciones con la instrucción breve y 14 con la guiada. Un fallo común a ambas fue repetir una comprobación que el usuario ya había explicado. Publico los ejemplos, los dos prompts y los resultados para que se pueda examinar ese error.

## Mi aportación

Definí el problema de soporte, el lenguaje de las preguntas y los requisitos de uso durante una llamada. Probé la aplicación en mi teléfono y utilicé los fallos observados para dirigir las siguientes iteraciones. El desarrollo, la preparación de pruebas y la documentación se realizaron con asistencia de Codex.

**Tecnologías** · JavaScript, Python, Android WebView, Playwright, Ollama y Qwen.

Este repositorio contiene la demo, capturas y una evaluación reproducible. El código completo y la APK permanecen privados. Los procedimientos requieren revisión antes de su uso profesional.
