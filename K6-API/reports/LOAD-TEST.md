# Reporte Load Test - httpbin.org

## Resultados de Ejecucion

**Configuracion:**
- VUs Constantes: 20
- Duracion: 31.6s
- Estrategia: Load test (carga sostenida)
- Total de peticiones: 523
- Iteraciones completadas: 523

## Analisis de Thresholds

Ambos thresholds PASARON exitosamente. El p95 de http_req_duration registro 439.92ms, cumpliendo con el umbral de p(95)<500ms. La tasa de http_req_failed fue 0.00% (0 fallos de 523 requests), superando ampliamente el limite de rate<0.01 (1%). Los checks alcanzaron una tasa de exito del 100% (1046 de 1046), sin ningun fallo en las validaciones de status 200 ni en la verificacion de contenido JSON.

## Metricas Clave

El sistema proceso 16.54 peticiones por segundo bajo carga constante de 20 VUs, con una duracion promedio de iteracion de 1.17s. La latencia promedio fue de 152.09ms con mediana de 85.8ms, demostrando que la mayoria de las peticiones fueron rapidas y consistentes. El p95 de 439.92ms y p90 de 301.88ms evidencian un comportamiento estable sin degradacion significativa. El maximo de 1.2s en http_req_duration representa un pico aislado que no afecto el desempeno general del test.

## Conclusion de Estabilidad

El sistema demostro excelente estabilidad bajo carga sostenida de 20 usuarios virtuales concurrentes durante 31.6 segundos. Con 0% de tasa de error, 100% de checks exitosos y latencias consistentes, httpbin.org manejo la carga sin ningun problema. La latencia p95 de 439.92ms esta comoda mente por debajo del umbral de 500ms, confirmando que el servicio mantiene tiempos de respuesta optimos bajo esta carga. El test valida que la API publica puede sostener 20 usuarios concurrentes con rendimiento predecible y sin fallos.

---

**Metricas Detalladas:**
- RPS: 16.54/s
- http_req_duration (avg): 152.09ms
- http_req_duration (p95): 439.92ms
- http_req_duration (max): 1.2s
- http_req_failed: 0.00%
- Checks exitosos: 100%
- Thresholds: PASS (2/2)
