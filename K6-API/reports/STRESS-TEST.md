# Reporte de Prueba de Carga: PRUEBA DE ESTRES hacia httpbin.org

## 1. Resumen de la Configuracion (Escenario)

La prueba se diseno para observar como reacciona el servicio ante un incremento escalonado de usuarios.

**Configuracion aplicada:**
```javascript
export const options = {
  stages: [
    { duration: '1m', target: 10 },
    { duration: '2m', target: 50 },
    { duration: '2m', target: 200 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed': ['rate<0.01'],
  },
};
```

- **Modelo de Carga:** Rampa ascendente (Ramping VUs)
- **Pico Maximo:** 200 usuarios concurrentes
- **Duracion Total:** 7 minutos de ejecucion

## 2. Analisis de los Thresholds (Umbrales)

Establecimos dos reglas de oro para considerar la prueba como "Exitosa":

- **Latencia:** El 95% de las peticiones deben responder en menos de 500ms
- **Fiabilidad:** Menos del 1% de las peticiones pueden fallar

**Estado Actual:** FALLIDO

La prueba no supero los criterios de aceptacion debido a la alta tasa de errores de conexion detectada en el pico de 200 usuarios.

## 3. Hallazgos Principales

- **Punto de Ruptura:** El sistema empezo a degradarse significativamente al cruzar el umbral de los 50-70 usuarios

- **Comportamiento de Errores:** Se observaron multiples errores de tipo request timeout y connectex. Esto indica que el servidor de httpbin dejo de aceptar nuevas conexiones de nuestra IP (posible bloqueo por seguridad o saturacion de recursos del host)

- **Estabilidad:** Durante el primer minuto (10 usuarios), el comportamiento fue estable, cumpliendo con los tiempos de respuesta esperados

## 4. Conclusiones y Proximos Pasos

El escenario de 200 usuarios es demasiado agresivo para una API publica y gratuita. Para continuar con las practicas de forma efectiva:

1. **Ajuste de Escala:** Reducir el objetivo maximo a 30 usuarios para validar que los thresholds pasen a verde

2. **Optimizacion del Script:** Asegurarse de que cada usuario tenga un sleep(1) para no saturar el socket local de la maquina

3. **Prueba Local:** Si el objetivo es probar con 200 usuarios, el siguiente nivel es correr la API en un contenedor de Docker local para eliminar la latencia del internet y los bloqueos externos
