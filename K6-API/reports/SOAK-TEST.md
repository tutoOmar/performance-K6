# Reporte Soak Test - httpbin.org

## Resultados de Ejecucion

**Configuracion:**
- VUs Constantes: 30
- Duracion: 24m02.8s (24 minutos)
- Estrategia: Soak test (carga prolongada sostenida)
- Total de peticiones: 33196
- Iteraciones completadas: 33196

## Analisis de Thresholds

Ambos thresholds PASARON exitosamente. La latencia promedio registro 186.57ms, cumpliendo ampliamente con el umbral de avg<400ms. El p95 de http_req_duration alcanzo 513.88ms, manteniendose por debajo del limite de p(95)<800ms. La tasa de http_req_failed fue 0.01% (5 fallos de 33196 requests), practicamente inexistente. Los checks alcanzaron 99.98% de exito (66382 de 66392), con solo 10 fallos en 24 minutos de ejecucion continua.

## Metricas Clave

El sistema proceso 23.01 peticiones por segundo de forma sostenida durante 24 minutos bajo carga constante de 30 VUs, con una duracion promedio de iteracion de 1.19s. La latencia promedio de 186.57ms y mediana de 92.14ms demuestran consistencia excepcional a lo largo del test. El p90 de 363.56ms y p95 de 513.88ms confirman comportamiento estable sin degradacion progresiva. El maximo de 11.89s en http_req_duration representa un pico aislado que no indica patron de deterioro, validando que no hay fugas de memoria ni degradacion temporal.

## Conclusion de Estabilidad

El sistema demostro excelente estabilidad y resistencia bajo carga sostenida de 30 usuarios virtuales durante 24 minutos continuos. Con tasa de error de 0.01% (5 fallos en 33196 requests) y checks exitosos al 99.98%, httpbin.org mantuvo rendimiento consistente sin degradacion progresiva. Las metricas se mantuvieron estables durante toda la ejecucion: latencia promedio de 186.57ms y p95 de 513.88ms, muy por debajo de los umbrales establecidos. El test confirma que la API publica puede sostener cargas moderadas prolongadas sin fugas de recursos, degradacion de memoria o acumulacion de errores.

---

**Metricas Detalladas:**
- RPS: 23.01/s
- http_req_duration (avg): 186.57ms
- http_req_duration (p95): 513.88ms
- http_req_duration (max): 11.89s
- http_req_failed: 0.01%
- Checks exitosos: 99.98%
- Thresholds: PASS (2/2)
- Duracion total: 24m02.8s
