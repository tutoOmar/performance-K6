# Pruebas de Performance con k6 - httpbin.org

Proyecto de pruebas de carga y rendimiento utilizando k6 contra la API publica httpbin.org. Incluye diferentes tipos de tests, reportes detallados y un agente personalizado de analisis.

## Estructura del Proyecto

```
K6-API/
├── load-test.js       # Prueba de carga sostenida (20 VUs)
├── spike-test.js      # Prueba de picos (hasta 120 VUs)
├── stress-test.js     # Prueba de estres (carga incremental)
├── soak-test.js       # Prueba de resistencia (carga prolongada)
├── ANALYSIS.md        # Analisis inicial de configuracion
└── reports/
    ├── LOAD-TEST.md   # Reporte de load test
    ├── SPIKE-TEST.md  # Reporte de spike test
    └── STRESS-TEST.md # Reporte de stress test

.github/
└── agents/
    └── k6-analyzer.agent.md  # Agente personalizado de analisis k6
```

## Scripts de Prueba

### Load Test
Prueba de carga sostenida con 20 usuarios virtuales constantes.

```bash
k6 run .\K6-API\load-test.js
```

**Thresholds:**
- `http_req_duration`: p(95)<500ms
- `http_req_failed`: rate<0.01

### Spike Test  
Prueba de picos de carga con escalamiento rapido hasta 120 usuarios virtuales.

```bash
k6 run .\K6-API\spike-test.js
```

**Thresholds:**
- `http_req_duration`: p(95)<1500ms
- `http_req_failed`: rate<0.05

### Stress Test
Prueba de estres con incremento escalonado de usuarios.

```bash
k6 run .\K6-API\stress-test.js
```

### Soak Test
Prueba de resistencia con carga prolongada para detectar fugas de memoria o degradacion.

```bash
k6 run .\K6-API\soak-test.js
```

## Agente de Analisis K6

Este proyecto incluye un agente personalizado de GitHub Copilot especializado en analizar resultados de k6.

**Uso:**
```
@K6 Performance Analyzer
[Pega aqui tus resultados de k6]
```

El agente genera informes concisos (maximo 3 parrafos) que incluyen:
1. Estado de thresholds
2. Interpretacion de metricas clave (RPS, latencia, errores)
3. Conclusion sobre estabilidad del sistema

## Reportes

Los reportes de cada tipo de prueba se encuentran en `K6-API/reports/` e incluyen:
- Resumen de configuracion
- Analisis de thresholds
- Metricas clave
- Conclusiones sobre estabilidad

Ver reportes individuales para detalles especificos de cada test ejecutado.

## Instalacion

1. Instala k6: https://k6.io/docs/getting-started/installation

**Windows (Chocolatey):**
```powershell
choco install k6
```

**Windows (Scoop):**
```powershell
scoop install k6
```

2. Clona el repositorio y ejecuta las pruebas

## Notas Importantes

- httpbin.org es una API publica gratuita con limitaciones
- Evita cargas superiores a 120 VUs para no ser bloqueado
- Para pruebas de mayor escala, considera desplegar un endpoint propio
- Los resultados pueden variar segun la latencia de red y disponibilidad del servicio
- Todos los scripts incluyen `sleep(1)` para evitar saturacion del socket local

## Recursos

- [Documentacion k6](https://k6.io/docs/)
- [httpbin.org API](https://httpbin.org/)
- [Tipos de pruebas de performance](https://k6.io/docs/test-types/introduction/)
