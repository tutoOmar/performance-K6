# Reporte Stress Test - httpbin.org

## Resultados de Ejecucion

**Configuracion:**
- VUs Maximos: 200
- Duracion: 7m01.2s
- Estrategia: Stress test (rampa incremental)
- Total de peticiones: 26020
- Iteraciones completadas: 26020
- Etapas: 10 → 50 → 200 → 0 VUs

## Analisis de Thresholds

Ambos thresholds PASARON exitosamente. El p95 de http_req_duration registro 518.1ms, cumpliendo ampliamente con el umbral de p(95)<1500ms. La tasa de http_req_failed fue 0.03% (8 fallos de 26020 requests), manteniendose por debajo del limite de rate<0.05 (5%). Los checks alcanzaron 99.96% de exito (52024 de 52040), con solo 16 fallos distribuidos en las validaciones de status 200 y contenido JSON durante toda la ejecucion de 7 minutos bajo carga incremental.

## Metricas Clave

El sistema proceso 61.78 peticiones por segundo durante la prueba de estres incremental, con una duracion promedio de iteracion de 1.18s. La latencia promedio fue de 185.3ms con mediana de 90.1ms, demostrando que la mayoria de las peticiones se procesaron rapidamente incluso bajo el escalamiento agresivo. El p90 de 364.14ms y p95 de 518.1ms evidencian comportamiento consistente a traves de las etapas. El maximo de 11.86s representa un pico aislado que no afecto el rendimiento general, confirmando que el sistema absorbio el incremento de 10 a 200 VUs sin colapso.

## Conclusion de Estabilidad

El sistema demostro notable resistencia bajo prueba de estres incremental escalando de 10 a 200 usuarios virtuales concurrentes durante 7 minutos. Con tasa de error de apenas 0.03% (8 fallos en 26020 requests) y checks exitosos al 99.96%, httpbin.org manejo el escalamiento agresivo sin degradacion critica. La latencia p95 de 518.1ms se mantuvo muy por debajo del umbral de 1500ms, confirmando que el servicio soporta incrementos progresivos de carga sin saturarse. El test valida que la API publica puede escalar hasta 200 usuarios concurrentes graduales con estabilidad aceptable, superando ampliamente los criterios de aceptacion establecidos.

---

**Metricas Detalladas:**
- RPS: 61.78/s
- http_req_duration (avg): 185.3ms
- http_req_duration (p95): 518.1ms
- http_req_duration (max): 11.86s
- http_req_failed: 0.03%
- Checks exitosos: 99.96%
- Thresholds: PASS (2/2)
