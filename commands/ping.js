module.exports = {
  name: 'ping',
  description: 'Responde con Pong y el ping del bot.',
  async execute(message) {
    const sent = await message.channel.send('Pinging...');
    sent.edit(`Pong! Latencia: ${sent.createdTimestamp - message.createdTimestamp}ms`);
  },
};
