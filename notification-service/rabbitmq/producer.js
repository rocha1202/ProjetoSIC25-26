const amqp = require("amqplib");

let channel;

async function connect() {
  const conn = await amqp.connect("amqp://rabbitmq");
  channel = await conn.createChannel();
  await channel.assertQueue("notifications");
}

async function sendEvent(event) {
  if (!channel) await connect();
  channel.sendToQueue(
    "notifications",
    Buffer.from(JSON.stringify(event))
  );
}

module.exports = { sendEvent };
