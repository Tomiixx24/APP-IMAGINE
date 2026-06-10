const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, ActivityType } = require('discord.js');
require('dotenv').config();

const configPath = path.join(__dirname, 'config.json');
const config = fs.existsSync(configPath) ? require(configPath) : {};

const token = process.env.DISCORD_TOKEN;
const prefix = config.prefix || '!';

if (!token) {
  console.error('Error: falta el token en .env (DISCORD_TOKEN).');
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});
client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  client.commands.set(command.name, command);
}

client.once('ready', () => {
  console.log(`${client.user.tag} está en línea.`);
  const activity = config.activity || 'Servidor IMAGINE';
  client.user.setActivity(activity, { type: ActivityType.Playing });
});

client.on('messageCreate', async message => {
  if (message.author.bot || !message.guild) return;
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/\s+/);
  const commandName = args.shift().toLowerCase();

  const command = client.commands.get(commandName);
  if (!command) return;

  try {
    await command.execute(message, args, config);
  } catch (error) {
    console.error(error);
    await message.reply('Hubo un error al ejecutar el comando.');
  }
});

client.login(token);
