const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require("discord.js");
require("dotenv").config();

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

// ====== REGISTER COMMAND ======
const commands = [
    new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Tes apakah bot hidup")
].map(cmd => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

client.on("ready", async () => {
    console.log(`Bot login sebagai ${client.user.tag}`);

    try {
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands }
        );
        console.log("Slash command berhasil di-upload!");
    } catch (err) {
        console.error(err);
    }
});

// ===== REPLY COMMAND =====
client.on("interactionCreate", async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === "ping") {
        await interaction.reply("Pong!");
    }
});

client.login(process.env.TOKEN);
