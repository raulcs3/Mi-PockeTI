# ¿Cuándo conviene que un asistente se abstenga?

[English](README.en.md) · [Explorar las 720 decisiones](https://raulcs3.github.io/Mi-PockeTI/pruebas.html) · [Volver a Mi PockeTI](../../README.md)

> «Un correo normal sale bien. Al añadir los planos me dice que supero el máximo permitido.»

En el **caso 5**, la opción esperada era comprobar el límite de tamaño de los adjuntos. Con el prompt breve ambos modelos la eligieron. Con más instrucciones, Qwen 3.5 9B devolvió 0. En una tercera versión, el prompt aclaraba que una comprobación podía ser útil aunque se desconociera la causa. El modelo volvió a elegir la opción correcta.

## Qué cambió

Cada consulta ofrece tres posibles comprobaciones. El modelo elige 1, 2 o 3. Puede elegir 0 si ninguna encaja. Solo recibe el relato y las opciones. Los [tres prompts y parámetros](comparar.py) son públicos.

1. **Breve** pide elegir la comprobación más útil.
2. **Contexto** pide distinguir qué funciona, ignorar instrucciones citadas y descartar preguntas ya respondidas.
3. **Criterio** precisa cuándo elegir 0. Se escribió tras revisar los fallos de los dos primeros y se probó de nuevo con los mismos casos. Es una iteración exploratoria.

| Modelo y prompt | Iniciales /100 | Soporte /75 | Otros /25 | Abstenciones en soporte | Mediana inicial en ms | Nuevos /20 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 4B · Breve | 87 | 66 | 21 | 0 | 243 | 15 |
| 4B · Contexto | **90** | 65 | 25 | 0 | 241 | 16 |
| 4B · Criterio | 87 | 62 | 25 | 6 | 221 | 12 |
| 9B · Breve | 86 | 62 | 24 | 3 | 464 | **18** |
| 9B · Contexto | 40 | 15 | 25 | 59 | 502 | 7 |
| 9B · Criterio | 78 | 53 | 25 | 8 | 586,5 | 14 |

**Cómo leer la tabla.** Soporte y Otros cuentan los aciertos en los dos grupos iniciales. Abstenerse en soporte cuenta como fallo. En Otros es la respuesta correcta. La mediana mide el tiempo local de petición y respuesta tras cargar el modelo. El último grupo se puntúa aparte.

- **La puntuación global puede ocultar un retroceso.** En 4B, Contexto ganó cuatro aciertos en Otros pero perdió uno en Soporte. En el caso 1 volvió a pedir revisar los filtros aunque la persona ya los había descartado.
- **Una regla puede dejar fuera consultas válidas.** En 9B, Contexto rechazó 59 de 75 consultas técnicas. Criterio redujo esa cifra a 8, aunque Breve consiguió más aciertos. Se modificaron varias frases a la vez, así que esta prueba no permite atribuir el cambio a una sola.
- **La clasificación cambia en casos nuevos.** En cinco temas adicionales, 9B con Breve acertó 18 de 20. Son pocos ejemplos y no justifican cambiar el modelo de la aplicación.

## Diseño y límites

Los [100 casos iniciales](casos.json) agrupan 25 temas. Cada tema comparte tres opciones entre tres consultas técnicas y otra ajena al soporte. Una de cada cuatro incluye una orden citada que apunta a una opción incorrecta. Los [20 casos adicionales](nuevos.json) se prepararon después del análisis inicial y se ejecutaron con las tres instrucciones fijadas. Las etiquetas se definieron antes de cada ejecución, con asistencia de Codex y sin validación externa. Todos los ejemplos son ficticios y están en español.

Cada combinación se ejecutó una vez. Los temas comparten plantillas y algunas comprobaciones admiten otras interpretaciones. Se mide la coincidencia con una etiqueta, sin evaluar el diagnóstico completo, la redacción, la resolución de averías ni la seguridad general. La salida restringida a números impide medir invenciones en texto libre. La [prueba anterior de 16 casos](../README.md) usaba otros prompts y otro formato.

## Reproducción local

Desde esta carpeta, con Python 3.10 o posterior, Ollama en el puerto local 11434 y los dos modelos ya disponibles, ejecuta los tres lotes. Se crean archivos nuevos para conservar las mediciones originales.

```sh
python comparar.py --batch inicial --output replica-inicial.csv
python comparar.py --batch revision --output replica-revision.csv
python comparar.py --batch nuevos --output replica-nuevos.csv
```

[Resultados iniciales](resultados.csv) · [Revisión](revision.csv) · [Casos nuevos](nuevos.csv) · [Cálculo y controles](resumir.py)

Para comprobar los datos publicados sin ejecutar los modelos, usa `python resumir.py`. Verifica las etiquetas, la integridad de cada lote y regenera el archivo de la visualización a partir de los CSV publicados. Los tiempos pueden variar según el equipo. Se usó Ollama 0.40.19, temperatura 0, semilla 42 y estos modelos locales.

- `qwen3:4b-instruct` · `0edcdef34593eac1aa2be9c7d06c432dcf81945adca5eca2f27662c18f168ba0`
- `qwen3.5:9b` · `56671c2ab9385f9cfcb404638e32cd62d88e3501d44822208363c010179a3c90`
