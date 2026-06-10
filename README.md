# APP-IMAGINE

Aplicación de Discord encargada de facilitar las tareas, actividades y sistemas del servidor de IMAGINE en Discord.

## Descripción

APP-IMAGINE es un bot de Discord diseñado para ayudar en la gestión del servidor IMAGINE con comandos, automatizaciones y herramientas útiles.

## Información del bot

- Nombre del bot: `APP-IMAGINE`
- Descripción: `Bot de Discord para gestión del servidor IMAGINE`
- Prefijo de comandos: `!`
- Autor / desarrollador: `Tomiixx24`

## Estructura del proyecto

- `index.js`: Punto de entrada principal del bot.
- `package.json`: Dependencias y scripts de Node.js.
- `commands/`: Carpeta con los comandos del bot.
- `commands/ping.js`: Ejemplo de comando `!ping`.
- `config.json`: Configuración de prefijo, actividad, idioma y datos del servidor.
- `.env`: Contiene el token privado de Discord.
- `.gitignore`: Evita subir `.env`, `config.json`, `node_modules` y otros archivos locales.

## Instalación

1. Clona el repositorio:
   ```bash
git clone https://github.com/Tomiixx24/APP-IMAGINE.git
cd APP-IMAGINE
```
2. Instala dependencias:
   ```bash
npm install
```

## Configuración

1. Abre el archivo `.env` y pon tu token de Discord:
   ```env
DISCORD_TOKEN=tu_token_aqui
```

2. Abre `config.json` y ajusta los valores según tu servidor:
   ```json
{
  "prefix": "!",
  "ownerId": "TU_ID_AQUI",
  "activity": "Servidor IMAGINE",
  "language": "es",
  "guildId": "TU_GUILD_ID_AQUI"
}
```

3. Si agregas más comandos o ajustes, sigue usando `process.env.DISCORD_TOKEN` para el token y `config.json` para la configuración no sensible.

## Uso

Inicia el bot con:

```bash
npm start
```

Después de iniciar, usa el comando de prueba en Discord:

```text
!ping
```

Deberías recibir una respuesta como `Pong! Latencia: XXms`.

## Comando de ejemplo

- `!ping`: Comprueba que el bot está activo y muestra la latencia.

## Buenas prácticas de seguridad

- Nunca subas tu token real de Discord a GitHub.
- `.env` está en `.gitignore` para proteger el token.
- Si configuras valores sensibles extra, mantenlos fuera del repositorio o en variables de entorno.

## Siguientes pasos

Si quieres, ahora puedo:

1. Añadir más comandos como `!help`, `!ban`, `!clear`.
2. Ajustar el bot a tus funciones específicas del servidor.
3. Incluir soporte para una estructura de comandos más completa.
