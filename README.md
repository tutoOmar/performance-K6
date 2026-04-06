# Prueba de estrés con k6 hacia httpbin.org

Archivo de ejemplo: `httpbin_k6_test.js`

Instrucciones rápidas:

1. Instala k6: https://k6.io/docs/getting-started/installation
2. Ejecuta:

```bash
k6 run httpbin_k6_test.js
```

Notas:
- Empieza con la configuración por defecto y sube la carga gradualmente.
- Observa códigos `429` o `5xx` para identificar límites del servicio.
- Para pruebas de mayor escala, considera desplegar un endpoint propio.
