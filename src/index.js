require("dotenv").config();
const { Client, IntentsBitField, ActivityType } = require("discord.js");
const fs = require("fs");

// Proměnné


var konto_uzivatele = [];
var id_uzivatele = [];
var den_uzivatele = [];
var minuty_uzivatele = [];
//
var index = 0;
//
var nalez = 0;
//
var i = 0;
//
var sazka = 0;
//
var datum;
//
var den, minuty;
//
var rozdil;
//
var mesic;
//
var obsah;


// Proměnné





//
//
const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ]
});
//
//







// Zapnutí

client.on("ready", (client_) =>{
    

    // ID_UZIVATELE
    if (fs.existsSync("id_uzivatele.txt")) {
        obsah = fs.readFileSync("id_uzivatele.txt", "utf-8");
        id_uzivatele = obsah
        .split("\n")
        .map(radek => radek.replace('\r', '').trim())
        .filter(radek => radek.trim() !== ''); 
        console.log('id_uzivatele:', id_uzivatele);
    } else {
        console.log("Soubor id_uzivatele neexistuje");
    }
    // ID_UZIVATELE


    // KONTO_UZIVATELE
    if (fs.existsSync("konto_uzivatele.txt")) {
        obsah = fs.readFileSync("konto_uzivatele.txt", "utf-8");
        konto_uzivatele = obsah
            .split('\n')
            .map(radek => radek.replace('\r', '').trim())
            .filter(radek => radek.trim() !== '')
            .map(radek => parseInt(radek, 10));
            console.log('konto_uzivatele:', konto_uzivatele);
    } else {
        console.log("Soubor konto_uzivatele.txt neexistuje");
    }
    // KONTO_UZIVATELE


    // DEN_UZIVATELE
    if (fs.existsSync("den_uzivatele.txt")) {
        obsah = fs.readFileSync("den_uzivatele.txt", "utf-8");
        den_uzivatele = obsah
            .split('\n')
            .map(radek => radek.replace('\r', '').trim())
            .filter(radek => radek.trim() !== '')
            .map(radek => parseInt(radek, 10));
            console.log('den_uzivatele:', den_uzivatele);
    } else {
        console.log("Soubor den_uzivatele.txt neexistuje");
    }
    // DEN_UZIVATELE


    // MINUTY_UZIVATELE
    if (fs.existsSync("minuty_uzivatele.txt")) {
        obsah = fs.readFileSync("minuty_uzivatele.txt", "utf-8");
        minuty_uzivatele = obsah
            .split('\n')
            .map(radek => radek.replace('\r', '').trim())
            .filter(radek => radek.trim() !== '')
            .map(radek => parseInt(radek, 10));
            console.log('minuty_uzivatele:', minuty_uzivatele);
    } else {
        console.log("Soubor minuty_uzivatele.txt neexistuje");
    }
    // MINUTY_UZIVATELE











    // INDEX

    index = id_uzivatele.length;
    console.log("===================================");
    console.log(`INDEX: ${index}`);
    console.log("===================================");
    
    // INDEX





    // Hovna
    console.log("Jirka se vzbudil");

    client.user.setActivity({
        name: "Vagabund",
        type: ActivityType.Streaming,
        url: "https://www.youtube.com/watch?v=NKUeoED0G38&ab_channel=IgorKme%C5%A5o-Kme%C5%A5oband",
    });
    // Hovna



});

// Zapnutí






// halda na commandy
client.on("interactionCreate", (interaction) => {

    if (interaction.isChatInputCommand()){
       
        // datum
        datum = `${interaction.createdAt.getDate().toString().padStart(2, "0")}.${(interaction.createdAt.getUTCMonth()+1).toString().padStart(2,"0")}.${interaction.createdAt.getFullYear()} || ${interaction.createdAt.getHours()}:${interaction.createdAt.getMinutes().toString().padStart(2, "0")}`
        // datum
        
        /////////////////////////////////////////////////// >>>>>>> KONTO
        if (interaction.commandName === "konto"){
                console.log("===========");
                console.log("===========");
                console.log(`/konto`);
                console.log("===========");
                console.log("===========");
            // pokud by se jednalo o prvního uživatele
            if (index === 0){
                id_uzivatele[index] = interaction.user.id;
                    // ID_UZIVATELE
                    obsah = id_uzivatele.join('\n');
                    fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                    // ID_UZIVATELE
                konto_uzivatele[index] = 0;
                    // KONTO_UZIVATELE
                    obsah = konto_uzivatele.join('\n');
                    fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                    // KONTO_UZIVATELE
                interaction.reply(`Stav konta: ${konto_uzivatele[index]}Kč.`);
                console.log("===========================================================================================================================================");
                console.log(`Založil jsem uživatele s indexem ${index}. | /konto | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                index+=1;
            }
            // pokud by se jednalo o prvního uživatele
            //
            // pokud se nejedná o prvního uživatele
            else{
                console.log("===========================================================================================================================================");
                console.log(`Začínám s hledáním v poli... | /konto | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                // vyresetování proměnných na hledání
                i = 0;
                nalez = 0;
                // vyresetování proměnných na hledání

                //algoritmus na hledání uživatele
                while (i < index && nalez === 0){
                    if (id_uzivatele[i] === interaction.user.id){
                        nalez = 1;
                    }
                    else{
                    i++;
                    }
                }
                // algoritmus na hledání uživatele
                
                // pokud uživatel je v poli
                if (nalez === 1){
                    console.log("===========================================================================================================================================");
                    console.log(`Nalezl jsem uživatele v poli. | /konto | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    interaction.reply(`Stav konta: ${konto_uzivatele[i]}Kč.`);
                }
                // pokud uživatel je v poli
                
                // pokud by uživatel nebyl v poli
                else{
                    console.log("===========================================================================================================================================");
                    console.log(`Uživatele jsem v poli nenašel, zaeviduji ho... | /konto | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    id_uzivatele[index] = interaction.user.id;
                        // ID_UZIVATELE
                        obsah = id_uzivatele.join('\n');
                        fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                        // ID_UZIVATELE
                    konto_uzivatele[index] = 0;
                        // KONTO_UZIVATELE
                        obsah = konto_uzivatele.join('\n');
                        fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                        // KONTO_UZIVATELE
                    interaction.reply(`Stav konta: ${konto_uzivatele[index]}Kč.`);
                    console.log("===========================================================================================================================================");
                    console.log(`Založil jsem uživatele s indexem ${index}. | /konto | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    index+=1;
                    
                }
                // pokud by uživatel nebyl v poli
            }
            // pokud se nejedná o prvního uživatele
                console.log("===========");
                console.log("===========");
                console.log(`/konto`);
                console.log("===========");
                console.log("===========");
        }                

          /////////////////////////////////////////////////// >>>>>>> KONTO




        //
        else if (interaction.commandName === "davka"){
                console.log("===========");
                console.log("===========");
                console.log(`/davka`);
                console.log("===========");
                console.log("===========");
            // Součaný čas spuštění commandu
            den = interaction.createdAt.getDate();
            minuty = ((interaction.createdAt.getHours()*60)+interaction.createdAt.getMinutes());

            //console.log(`Command spuštěn: Den: ${den} | Minuty: ${minuty} | /davka`);
            // Současný čas spuštění commandu

             // pokud by se jednalo o prvního uživatele
             if (index === 0){
                id_uzivatele[index] = interaction.user.id;
                    // ID_UZIVATELE
                    obsah = id_uzivatele.join('\n');
                    fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                    // ID_UZIVATELE
                konto_uzivatele[index] = 5000;
                    // KONTO_UZIVATELE
                    obsah = konto_uzivatele.join('\n');
                    fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                    // KONTO_UZIVATELE
                // čas, kdy uživatel spustil command
                    den_uzivatele[index] = den;
                        // DEN_UZIVATELE
                        obsah = den_uzivatele.join('\n');
                        fs.writeFileSync("den_uzivatele.txt", obsah, "utf-8");
                        // DEN_UZIVATELE
                    minuty_uzivatele[index] = minuty;
                        // MINUTY_UZIVATELE
                        obsah = minuty_uzivatele.join('\n');
                        fs.writeFileSync("minuty_uzivatele.txt", obsah, "utf-8");
                        // MINUTY_UZIVATELE
                // čas, kdy uživatel spustil command
                interaction.reply("Jirka se na tebe usmál a podal ti bankovku s Tomáškem Garriguem Masarykem.");
                console.log("===========================================================================================================================================");
                console.log(`Založil jsem uživatele s indexem ${index}. | /davka | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                index+=1;
            }
            // pokud by se jednalo o prvního uživatele
            //
            // pokud se nejedná o prvního uživatele
            else{
                console.log("===========================================================================================================================================");
                console.log(`Začínám s hledáním v poli... | /davka | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                // vyresetování proměnných na hledání
                i = 0;
                nalez = 0;
                // vyresetování proměnných na hledání

                //algoritmus na hledání uživatele
                while (i < index && nalez === 0){
                    if (id_uzivatele[i] === interaction.user.id){
                        nalez = 1;
                    }
                    else{
                    i++;
                    }
                }
                // algoritmus na hledání uživatele
                
                // pokud uživatel je v poli
                if (nalez === 1){
                    console.log("===========================================================================================================================================");
                    console.log(`Našel jsem uživatele v poli. | /davka | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");

                    if(den === den_uzivatele[i]){
                        
                            rozdil = minuty-minuty_uzivatele[i];
                            rozdil = 30-rozdil;
                            if (rozdil > 0){
                                console.log("===========================================================================================================================================");
                                console.log(`Uživatel musí počkat ještě ${rozdil} minut. | ${interaction.user.username} | ${datum}`);
                                console.log("===========================================================================================================================================");
                                if (rozdil >= 5){
                                interaction.reply(`Další dávku si můžeš vybrat za ${rozdil} minut.`);
                                }
                                else if (rozdil > 1){
                                    interaction.reply(`Další dávku si můžeš vybrat za ${rozdil} minuty.`);
                                }
                                else{
                                    interaction.reply(`Další dávku si můžeš vybrat za ${rozdil} minutu.`);
                                }
                            }
                            else{
                                console.log("===========================================================================================================================================");
                                console.log(`rozdil = ${rozdil} | Uživatel už nemá cooldown, dostává dávku. | ${interaction.user.username} | ${datum}`);
                                console.log("===========================================================================================================================================");
                                konto_uzivatele[i]+=5000;
                                    // KONTO_UZIVATELE
                                    obsah = konto_uzivatele.join('\n');
                                    fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                                    // KONTO_UZIVATELE
                                interaction.reply("Jirka se na tebe usmál a podal ti bankovku s Tomáškem Garriguem Masarykem.");
                                // čas, kdy uživatel spustil command
                                den_uzivatele[i] = den;
                                    // DEN_UZIVATELE
                                    obsah = den_uzivatele.join('\n');
                                    fs.writeFileSync("den_uzivatele.txt", obsah, "utf-8");
                                    // DEN_UZIVATELE
                                minuty_uzivatele[i] = minuty;
                                    // MINUTY_UZIVATELE
                                    obsah = minuty_uzivatele.join('\n');
                                    fs.writeFileSync("minuty_uzivatele.txt", obsah, "utf-8");
                                    // MINUTY_UZIVATELE
                                // čas, kdy uživatel spustil command
                            }
                    }
                    else{
                        console.log("===========================================================================================================================================");
                        console.log(`Není stejný den, uživatel dostává dávku. | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        konto_uzivatele[i]+=5000;
                            // KONTO_UZIVATELE
                            obsah = konto_uzivatele.join('\n');
                            fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                            // KONTO_UZIVATELE
                        interaction.reply("Jirka se na tebe usmál a podal ti bankovku s Tomáškem Garriguem Masarykem.");
                        // čas, kdy uživatel spustil command
                        den_uzivatele[i] = den;
                            // DEN_UZIVATELE
                            obsah = den_uzivatele.join('\n');
                            fs.writeFileSync("den_uzivatele.txt", obsah, "utf-8");
                            // DEN_UZIVATELE
                        minuty_uzivatele[i] = minuty;
                            // MINUTY_UZIVATELE
                            obsah = minuty_uzivatele.join('\n');
                            fs.writeFileSync("minuty_uzivatele.txt", obsah, "utf-8");
                            // MINUTY_UZIVATELE
                        // čas, kdy uživatel spustil command
                    }
                }
                // pokud uživatel je v poli
                
                // pokud by uživatel nebyl v poli
                else{
                    console.log("===========================================================================================================================================");
                    console.log(`Uživatele jsem v poli nenašel, zaeviduji ho... | /davka | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    console.log("===========================================================================================================================================");
                    console.log(`Založil jsem uživatele s indexem ${index}. | /davka | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    id_uzivatele[index] = interaction.user.id;
                        // ID_UZIVATELE
                        obsah = id_uzivatele.join('\n');
                        fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                        // ID_UZIVATELE
                    konto_uzivatele[index] = 5000;
                        // KONTO_UZIVATELE
                        obsah = konto_uzivatele.join('\n');
                        fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                        // KONTO_UZIVATELE
                        // čas, kdy uživatel spustil command
                        den_uzivatele[index] = den;
                            // DEN_UZIVATELE
                            obsah = den_uzivatele.join('\n');
                            fs.writeFileSync("den_uzivatele.txt", obsah, "utf-8");
                            // DEN_UZIVATELE
                        minuty_uzivatele[index] = minuty;
                            // MINUTY_UZIVATELE
                            obsah = minuty_uzivatele.join('\n');
                            fs.writeFileSync("minuty_uzivatele.txt", obsah, "utf-8");
                            // MINUTY_UZIVATELE
                            // čas, kdy uživatel spustil command
                    interaction.reply("Jirka se na tebe usmál a podal ti bankovku s Tomáškem Garriguem Masarykem.");
                    index+=1;
                }
                // pokud by uživatel nebyl v poli
            }
            // pokud se nejedná o prvního uživ
            console.log("===========");
            console.log("===========");
            console.log(`/davka`);
            console.log("===========");
            console.log("===========");
        }





        else if (interaction.commandName === "gamba"){
                console.log("===========");
                console.log("===========");
                console.log(`/gamba`);
                console.log("===========");
                console.log("===========");

            // pokud by se jednalo o prvního uživatele
            if (index === 0){
                id_uzivatele[index] = interaction.user.id;
                // ID_UZIVATELE
                obsah = id_uzivatele.join('\n');
                fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                // ID_UZIVATELE
                konto_uzivatele[index] = 0;
                    // KONTO_UZIVATELE
                    obsah = konto_uzivatele.join('\n');
                    fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                    // KONTO_UZIVATELE
                console.log("===========================================================================================================================================");
                console.log(`Založil jsem uživatele s indexem ${index}. | /gamba | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                
                sazka = interaction.options.getNumber("sazka");
                if (sazka <= 0){
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel zkusil zadat nulu, nebo menší. | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        interaction.reply("Jirka si myslel, že s ním chceš vyjebat a poslal na tebe pana Luktumu.");
                }
                else{
                    console.log("===========================================================================================================================================");
                    console.log(`Uživatel jako první věc zadal /gamba | /gamba | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    interaction.reply("Jirka tě poslal pryč a zavolal na tebe exekutora.");
                }
                index+=1;
            }
            
            // pokud by se jednalo o prvního uživatele
            //
            // pokud se nejedná o prvního uživatele
            else{
                console.log("===========================================================================================================================================");
                console.log(`Začínám s hledáním v poli... | /gamba | ${interaction.user.username} | ${datum}`);
                console.log("===========================================================================================================================================");
                // vyresetování proměnných na hledání
                i = 0;
                nalez = 0;
                // vyresetování proměnných na hledání

                //algoritmus na hledání uživatele
                while (i < index && nalez === 0){
                    if (id_uzivatele[i] === interaction.user.id){
                        nalez = 1;
                    }
                    else{
                    i++;
                    }
                }
                // algoritmus na hledání uživatele
                
                // pokud uživatel je v poli
                if (nalez === 1){
                    console.log("===========================================================================================================================================");
                    console.log(`Nalezl jsem uživatele v poli. | /gamba | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    
                    // GAMBA
                    //
                    sazka = Math.round(interaction.options.getNumber("sazka"));
                    
                    //
                    if (sazka <= 0){
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel zkusil zadat nulu, nebo menší. | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        interaction.reply("Jirka si myslel, že s ním chceš vyjebat a poslal na tebe pana Luktumu.");
                    }
                    else{
                    if (sazka > konto_uzivatele[i]){
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel má menší zůstatek, než sázku. | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        interaction.reply("Jirka tě poslal pryč a zavolal na tebe exekutora.");
                    }
                    else if (Math.round(Math.random()*1) === 0){
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel vyhrál ${sazka}. | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");

                        konto_uzivatele[i]+=sazka;
                            // KONTO_UZIVATELE
                            obsah = konto_uzivatele.join('\n');
                            fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                            // KONTO_UZIVATELE
                        interaction.reply(`Jirka ti gratuluje, protože jsi vyhrál. Stav konta: ${konto_uzivatele[i]}Kč.`);
                    }
                    else{
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel prohrál ${sazka}. | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        konto_uzivatele[i]-=sazka;
                            // KONTO_UZIVATELE
                            obsah = konto_uzivatele.join('\n');
                            fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                            // KONTO_UZIVATELE
                        interaction.reply(`Jirka se mírně zamračil... Prohrál jsi. Stav konta: ${konto_uzivatele[i]}Kč.`);
                    }
                }
                    // GAMBA
                }
                // pokud uživatel je v poli
                
                // pokud by uživatel nebyl v poli
                else{
                    console.log("===========================================================================================================================================");
                    console.log(`Uživatele jsem v poli nenašel, zaeviduji ho... | /gamba | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    id_uzivatele[index] = interaction.user.id;
                    // ID_UZIVATELE
                    obsah = id_uzivatele.join('\n');
                    fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                    // ID_UZIVATELE
                    konto_uzivatele[index] = 0;
                        // KONTO_UZIVATELE
                        obsah = konto_uzivatele.join('\n');
                        fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                        // KONTO_UZIVATELE
                    console.log("===========================================================================================================================================");
                    console.log(`Založil jsem uživatele s indexem ${index}. | /gamba | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");

                    sazka = interaction.options.getNumber("sazka");
                    if (sazka <= 0){
                            console.log("===========================================================================================================================================");
                            console.log(`Uživatel zkusil zadat nulu, nebo menší. | /gamba | ${interaction.user.username} | ${datum}`);
                            console.log("===========================================================================================================================================");
                            interaction.reply("Jirka si myslel, že s ním chceš vyjebat a poslal na tebe pana Luktumu.");
                    }
                    else{
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatel jako první věc zadal /gamba | /gamba | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        interaction.reply("Jirka tě poslal pryč a zavolal na tebe exekutora.");
                    }
                    index+=1;
                    
                }
                // pokud by uživatel nebyl v poli
            }
            // pokud se nejedná o prvního uživatele
            console.log("===========");
            console.log("===========");
            console.log(`/gamba`);
            console.log("===========");
            console.log("===========");
        }




        else if (interaction.commandName === "konec"){
            console.log("===========");
            console.log("===========");
            console.log(`/konec`);
            console.log("===========");
            console.log("===========");
                // pokud by se jednalo o prvního uživatele
                    if (index === 0){
                    id_uzivatele[index] = interaction.user.id;
                        // ID_UZIVATELE
                        obsah = id_uzivatele.join('\n');
                        fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                        // ID_UZIVATELE
                    konto_uzivatele[index] = -5000;
                        // KONTO_UZIVATELE
                        obsah = konto_uzivatele.join('\n');
                        fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                        // KONTO_UZIVATELE
                    interaction.reply("Jirka si myslel, že s ním chceš vyjebat a zavolal na tebe Laca, který tě na místě okradl o jednu sociální dávku.");
                    console.log("===========================================================================================================================================");
                    console.log(`Založil jsem uživatele s indexem ${index}. | /konec | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    index+=1;
                    }
                // pokud by se jednalo o prvního uživatele

                else{
                    console.log("===========================================================================================================================================");
                    console.log(`Začínám s hledáním v poli... | /konec | ${interaction.user.username} | ${datum}`);
                    console.log("===========================================================================================================================================");
                    // vyresetování proměnných na hledání
                    i = 0;
                    nalez = 0;
                    // vyresetování proměnných na hledání
    
                    //algoritmus na hledání uživatele
                    while (i < index && nalez === 0){
                        if (id_uzivatele[i] === interaction.user.id){
                            nalez = 1;
                        }
                        else{
                        i++;
                        }
                    }
                    // algoritmus na hledání uživatele
                    
                    // pokud uživatel je v poli
                    if (nalez === 1){
                        console.log("===========================================================================================================================================");
                        console.log(`Nalezl jsem uživatele v poli. | /konec | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        konto_uzivatele[i]-=5000;
                            // KONTO_UZIVATELE
                            obsah = konto_uzivatele.join('\n');
                            fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                            // KONTO_UZIVATELE
                        interaction.reply("Jirka si myslel, že s ním chceš vyjebat a zavolal na tebe Laca, který tě na místě okradl o jednu sociální dávku.");
                    }
                    // pokud uživatel je v poli
                    
                    // pokud by uživatel nebyl v poli
                    else{
                        console.log("===========================================================================================================================================");
                        console.log(`Uživatele jsem v poli nenašel, zaeviduji ho... | /konec | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        id_uzivatele[index] = interaction.user.id;
                            // ID_UZIVATELE
                            obsah = id_uzivatele.join('\n');
                            fs.writeFileSync("id_uzivatele.txt", obsah, "utf-8");
                            // ID_UZIVATELE
                        konto_uzivatele[index] = -5000;
                            // KONTO_UZIVATELE
                            obsah = konto_uzivatele.join('\n');
                            fs.writeFileSync("konto_uzivatele.txt", obsah, "utf-8");
                            // KONTO_UZIVATELE
                        interaction.reply("Jirka si myslel, že s ním chceš vyjebat a zavolal na tebe Laca, který tě na místě okradl o jednu sociální dávku.");
                        console.log("===========================================================================================================================================");
                        console.log(`Založil jsem uživatele s indexem ${index}. | /konec | ${interaction.user.username} | ${datum}`);
                        console.log("===========================================================================================================================================");
                        index+=1;
                        
                    }
                    // pokud by uživatel nebyl v poli
                }
                console.log("===========");
                console.log("===========");
                console.log(`/konec`);
                console.log("===========");
                console.log("===========");
        }













       
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    

    
    





    } // Jetli je to slash command

})
// halda na commandy






//
client.login(process.env.TOKEN);

