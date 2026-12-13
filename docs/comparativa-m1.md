# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Antigravity
- Herramienta B: Copilot

## Comparación
| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 10 min | 15 min |
| Correcciones necesarias | 0 | 1 |
| Tests (¿pasan? ¿cubren casos borde?) | Sí, no cubre (la herramienta comprende que hay muchísimos casos bordes sin cubrir pero no lo hizo porque no se lo pedí explícitamente) | Sí, no cubre (la herramienta también comprende que no se cubren casos borde, pero en este caso ha mencionado menos casos) |
| Fidelidad a AGENTS.md | Sí, muy fiel | Sí, muy fiel |

## Qué acepté, qué corregí y por qué
Con antigravity el proceso fué muy simple y directo, creó la interfaz, la función y los test rápidamente y luego me dió la opción de instalar vitest y typescript, la cuál acepté.

Con copilot el proceso fué el mismo, salvo que no me pidió instalar vitest y typescript, y tuve que hacer una iteración más diciéndole a la herramienta que los instale.

En ambos casos los test pasaron.

## Un caso borde que el prompt no contemplaba
Con ambas herramientas se detectaron varios casos borde no contemplados, por ejemplo el de cantidad: 0 o precio: 0. Otro recurrente fué el de descuento: 0 o descuento: 1.

Los casos borde no se corrigieron en el código ya que no formaban parte del prompt original. Esto es algo que yo decidí personalmente, ya que eran varios y me pareció exagerado escalar tanto el trabajo de este módulo.

## Para qué tarea usaría cada herramienta
Veo a Antigravity como una herramienta más completa como agente, entonces lo usaría más en tareas complejas o largas. Copilot en cambio, la usaría para autocompletar o consultar acerca de dudas puntuales.