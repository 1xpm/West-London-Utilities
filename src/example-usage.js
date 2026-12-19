// A minimal bot showing the three lines you add to an existing discord.js bot.
const { Client, Events, GatewayIntentBits } = require('discord.js');
const { Pool } = require('pg');
const { createGiveawaySystem } = require('./index');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 1. Create the system once.
const giveaways = createGiveawaySystem({ client, pool, color: 0x565eab, staffRoleId: process.env.STAFF_ROLE_ID });

client.once(Events.ClientReady, async () => {
  // 2. Register its slash commands with your own, then start it.
  await client.application.commands.set(giveaways.commands, process.env.GUILD_ID);
  await giveaways.start();
  console.log('Ready');
});

client.on(Events.InteractionCreate, async (interaction) => {
  // 3. Let it handle its own commands and buttons first.
  if (await giveaways.handle(interaction)) return;
  // ...your existing interaction code goes here.
});

client.login(process.env.DISCORD_TOKEN);
