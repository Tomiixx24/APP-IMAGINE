# APP-IMAGINE

Aplicación de Discord encargada de facilitar las tareas, actividades y sistemas del servidor de IMAGINE en Discord.

## Descripción

APP-IMAGINE es un bot de Discord diseñado para ayudar en la gestión del servidor IMAGINE con comandos, automatizaciones y herramientas útiles.

## Información del bot

- Nombre del bot: `TU_NOMBRE_DEL_BOT`
- Descripción: `DESCRIPCIÓN_DEL_BOT`
- Prefijo de comandos: `!` (o el que uses en config.json)
- Autor / desarrollador: `TU_NOMBRE_AQUI`

> Envía los detalles reales del bot y actualizo esta sección con la información completa.

## Instalación

1. Clona el repositorio:
   ```bash
git clone https://github.com/Tomiixx24/APP-IMAGINE.git
cd APP-IMAGINE
```
2. Instala dependencias (si tu bot usa Node.js):
   ```bash
npm install
```

## Configuración

1. Abre el archivo `.env` y pon tu token de Discord:
   ```env
DISCORD_TOKEN=tu_token_aqui
```

2. Abre el archivo `config.json` y ajusta los valores según tu servidor:
   ```json
{
  "prefix": "!",
  "ownerId": "TU_ID_AQUI",
  "activity": "Servidor IMAGINE",
  "language": "es",
  "guildId": "TU_GUILD_ID_AQUI"
}
```

3. Si tu bot tiene otros parámetros, añádelos en `config.json` y usa `process.env.DISCORD_TOKEN` en tu código.

## Uso

Ejecuta el bot con el comando correspondiente, por ejemplo:

```bash
node index.js
```

o si usas un script en package.json:

```bash
npm start
```

## Buenas prácticas de seguridad

- Nunca subas tu token real de Discord a GitHub.
- El archivo `.env` está listado en `.gitignore` para evitar que se suba al repositorio.
- Si usas `config.json` con datos sensibles, no lo subas o mantenlo fuera del control de versiones.

## Archivos creados

- `.gitignore`: Para ignorar `.env`, `config.json`, `node_modules` y otros archivos locales.
- `.env`: Contiene `DISCORD_TOKEN=tu_token_aqui`.
- `config.json`: Plantilla de configuración con valores de ejemplo.

## Próximos pasos

Envíame la información de tu bot (comandos, descripción, funciones, permisos, instalación específica, etc.) y actualizo el README con esos datos.
