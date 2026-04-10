# Configuración de OpenRouter

Esta guía te ayudará a configurar OpenRouter como proveedor de LLM para la aplicación.

## ¿Qué es OpenRouter?

OpenRouter es un servicio que te permite acceder a múltiples modelos de IA (OpenAI, Anthropic, Google, Meta, etc.) usando una sola API key y con precios competitivos.

## Pasos para configurar OpenRouter

### 1. Obtener tu API Key

1. Ve a [OpenRouter.ai](https://openrouter.ai)
2. Crea una cuenta o inicia sesión
3. Ve a la sección "Keys" en tu dashboard
4. Crea una nueva API key
5. Copia la API key

### 2. Configurar variables de entorno

1. Crea un archivo `.env` en la raíz del proyecto (si no existe):
   ```bash
   cp .env.example .env
   ```

2. Edita el archivo `.env` y agrega tu API key:
   ```env
   VITE_OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
   VITE_OPENROUTER_MODEL=openai/gpt-4
   ```

### 3. Elegir un modelo

OpenRouter soporta muchos modelos. Algunos populares:

#### Modelos de OpenAI
- `openai/gpt-4` - El más capaz (más caro)
- `openai/gpt-4-turbo` - Rápido y económico
- `openai/gpt-3.5-turbo` - Muy económico

#### Modelos de Anthropic
- `anthropic/claude-3.5-sonnet` - Excelente calidad
- `anthropic/claude-3-opus` - Máxima calidad
- `anthropic/claude-3-haiku` - Rápido y económico

#### Modelos de Google
- `google/gemini-pro` - Buen balance calidad/precio
- `google/gemini-pro-1.5` - Versión mejorada

#### Modelos de Meta
- `meta-llama/llama-3.1-405b-instruct` - Muy capaz y de código abierto

Ver todos los modelos disponibles en: https://openrouter.ai/models

### 4. Reiniciar la aplicación

Después de configurar las variables de entorno, reinicia el servidor de desarrollo:

```bash
bun run dev
```

## Ventajas de usar OpenRouter

✅ **Acceso a múltiples modelos** - Usa OpenAI, Anthropic, Google, Meta, etc. con una sola API key
✅ **Precios competitivos** - Generalmente más económico que usar cada proveedor directamente
✅ **Cambio fácil de modelos** - Solo cambia la variable `VITE_OPENROUTER_MODEL`
✅ **Sin necesidad de múltiples cuentas** - Una sola cuenta para todos los proveedores
✅ **Fallback automático** - Si un modelo no está disponible, OpenRouter puede usar uno alternativo

## Uso alternativo: OpenAI directo

Si prefieres usar OpenAI directamente en lugar de OpenRouter:

```env
# Comentar o eliminar estas líneas
# VITE_OPENROUTER_API_KEY=...
# VITE_OPENROUTER_MODEL=...

# Y usar esto en su lugar
VITE_OPENAI_API_KEY=sk-xxxxxxxxxxxxx
```

La aplicación detectará automáticamente cuál usar, dando prioridad a OpenRouter.

## Costos

Los precios varían según el modelo. Consulta los precios actualizados en:
https://openrouter.ai/models

Recomendación para empezar: `openai/gpt-3.5-turbo` (muy económico) o `google/gemini-pro` (gratis en algunos casos).

## Troubleshooting

### Error: "AI service not initialized"
- Verifica que el archivo `.env` existe y tiene las variables correctas
- Asegúrate de que la API key no sea `tu_api_key_aqui`
- Reinicia el servidor de desarrollo

### Error: "Invalid API key"
- Verifica que la API key de OpenRouter sea correcta
- Asegúrate de que tiene el prefijo `sk-or-v1-`

### Error: "Model not found"
- Verifica que el nombre del modelo sea correcto
- Consulta la lista de modelos disponibles en https://openrouter.ai/models

### La aplicación usa el modelo equivocado
- Verifica la variable `VITE_OPENROUTER_MODEL` en tu archivo `.env`
- Reinicia el servidor de desarrollo después de cambiar las variables

## Soporte

Para más información sobre OpenRouter:
- Documentación: https://openrouter.ai/docs
- Discord: https://discord.gg/openrouter
