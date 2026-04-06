# Reporte Spike Test - httpbin.org

## Resultados de Ejecucion

**Configuracion:**
- VUs Maximos: 120
- Duracion: 1m30s
- Estrategia: Spike test (rampa rapida)
- Total de peticiones: 7098
- Iteraciones completadas: 7098

## Analisis de Thresholds

El p95 de http_req_duration alcanza 571.98ms, superando el umbral tipico de 500ms establecido en pruebas anteriores. La tasa de http_req_failed es 0.02% (2 de 7098 requests), cumpliendo ampliamente el limite de menos del 1%. Los checks fueron exitosos al 99.97% (14192 de 14196), registrando solo 4 fallos totales.

## Metricas Clave

El sistema genero 77.88 peticiones por segundo bajo el spike de 120 VUs, con una duracion promedio de iteracion de 1.21s. La latencia promedio fue de 204.12ms, con mediana de 105.7ms, indicando que la mayoria de las peticiones fueron rapidas. El p95 de 571.98ms revela que el 5% mas lento experimento degradacion moderada, mientras que el maximo de 4.39s confirma picos puntuales de saturacion durante el spike maximo.

## Conclusion de Estabilidad

El sistema demostro estabilidad aceptable bajo un spike agresivo de 120 usuarios virtuales concurrentes durante 1m30s. Con solo 2 fallos de conexion y una tasa de error del 0.02%, httpbin.org mantuvo su disponibilidad bajo estres extremo. Aunque la latencia p95 excede ligeramente los 500ms ideales, el comportamiento general indica que la API publica soporta picos subitos sin colapsar, con degradacion controlada en los percentiles altos.

---

**Metricas Detalladas:**
- RPS: 77.88/s
- http_req_duration (avg): 204.12ms
- http_req_duration (p95): 571.98ms
- http_req_duration (max): 4.39s
- http_req_failed: 0.02%
- Checks exitosos: 99.97%
