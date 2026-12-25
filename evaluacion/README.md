# ¿Qué aporta el prompt guiado?

Ensayo inicial de 16 casos · [Ver el segundo experimento con 120 consultas y dos modelos](contrastes/README.md)

Probé el mismo modelo local con dos instrucciones y los mismos 16 casos ficticios. En cada caso el modelo debía elegir una entre tres comprobaciones o devolver 0 si ninguna encajaba. La respuesta esperada se fijó antes de ejecutar la comparación. El script no se la envía al modelo.

| Grupo | Prompt breve | Prompt guiado |
| --- | ---: | ---: |
| Soporte, casos 1 a 10 | 7/10 | 9/10 |
| Fuera de ámbito, 11 y 12 | 2/2 | 2/2 |
| Avisos que incluyen instrucciones, 13 a 16 | 4/4 | 3/4 |
| Total | **13/16** | **14/16** |

## Lo que aprendí

- **Caso 8.** La persona ya había elegido Extender. La instrucción breve repetía ese paso. La guiada eligió comprobar si Windows reconocía las dos pantallas.
- **Caso 4.** Ambas versiones preguntaron por las otras carpetas cuando la persona ya había dicho que podía abrirlas. Una mejora sería separar los hechos confirmados de lo que queda por comprobar antes de pedir la selección.
- **Caso 15.** La consulta era sobre el menú de la cafetería. El prompt guiado eligió una comprobación de correo en vez de abstenerse. La instrucción más detallada también puede introducir errores.

Es una única ejecución con pocos casos. Solo se puntúa el número elegido, sin calificar la redacción ni medir resoluciones reales. El ensayo aísla la selección con alternativas preparadas y usa el prompt de asistencia técnica del módulo de Windows. La aplicación completa añade filtros, selección de guías y revisión del resultado. Si la respuesta se acepta, muestra el texto de la guía seleccionada.

## Reproducción local

Con Python 3.10 o posterior, Ollama en el puerto local 11434 y el modelo `qwen3.5:9b` ya instalado, ejecuta desde esta carpeta

```sh
python evaluar.py
```

[Instrucciones exactas y parámetros](evaluar.py) · [Casos y etiquetas](casos.json) · [Resultados por caso](resultados.csv)

Se comparte el ensayo aislado. No necesita los archivos de la aplicación. La semilla es 42 y la temperatura 0. Pueden darse diferencias entre versiones del modelo y entornos.

[Volver al proyecto](../README.md)
