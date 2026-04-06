# Reporte Spike Test - httpbin.org

## Resultados de Ejecucion

**Configuracion:**
- VUs Maximos: 120
- Duracion: 1m33.9s
- Estrategia: Spike test (rampa rapida)
- Total de peticiones: 7136
- Iteraciones completadas: 7136

## Analisis de Thresholds

Ambos thresholds PASARON exitosamente. El p95 de http_req_duration registro 564.7ms, cumpliendo ampliamente con el umbral de p(95)<1500ms. La tasa de http_req_failed alcanzo 0.07% (5 de 7136 requests), manteniendose por debajo del limite de rate<0.05 (5%). Los checks fueron exitosos al 99.92% (14262 de 14272), con 10 fallos totales distribuidos entre verificaciones de status 200 y validacion de contenido JSON.

## Metricas Clave

El sistema proceso 76.03 peticiones por segundo bajo el spike de 120 VUs, con una duracion promedio de iteracion de 1.21s. La latencia promedio fue de 206.07ms con mediana de 102.32ms, confirmando que la mayoria de las peticiones fueron rapidas. El p95 de 564.7ms y p90 de 419.46ms muestran comportamiento estable en percentiles altos. El maximo de 8.2s en http_req_duration indica picos puntuales de saturacion durante el spike, probablemente en la transicion hacia los 120 VUs.

## Conclusion de Estabilidad

El sistema demostro excelente estabilidad bajo un spike agresivo de 120 usuarios virtuales concurrentes. Con una tasa de error de solo 0.07% (5 fallos de 7136 requests) y checks exitosos al 99.92%, httpbin.org manejo el pico de carga sin degradacion significativa. La latencia p95 de 564.7ms esta muy por debajo del umbral de 1500ms, confirmando que el servicio puede absorber picos subitos manteniendo tiempos de respuesta aceptables. El test valida que la API publica soporta escalamientos rapidos de carga con resiliencia adecuada.

---

**Metricas Detalladas:**
- RPS: 76.03/s
- http_req_duration (avg): 206.07ms
- http_req_duration (p95): 564.7ms
- http_req_duration (max): 8.2s
- http_req_failed: 0.07%
- Checks exitosos: 99.92%
- Thresholds: PASS (2/2)
