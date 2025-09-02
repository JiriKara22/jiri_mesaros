require("dotenv").config();
const { REST, Routes} = require("discord.js");

const commands = [
    {
        name: "konto",
        description: "Zjisti stav svého konta.",
    },
    {
        name: "davka",
        description: "Každou hodinu si můžeš zažádat o sociální dávku.",
    },
    {
        name: "gamba",
        description: "Vydřiduch Jiří zatočí kolem.",
        options:[
            {
                name: "sazka",
                description: "Kolik chceš vsadit.",
                type: 10,
                required: true,
            },
        ],
    },
    {
        name: "konec",
        description: "Pošleš Jirku domů.",
    },
]; // Commandy | Při změnění (smazání, nebo přidání commandu) uložit soubor a do terminalu >> node src/commandy.js

const rest = new REST({version: "10" }).setToken(process.env.TOKEN);

(async () => {
    try{
        console.log("Registruju commandy...");
        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        )

        console.log("Dokončil jsem registraci...");
    }
    catch (error){
        console.log(`error: ${error}`);
    }
})();