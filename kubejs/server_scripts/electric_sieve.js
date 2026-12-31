const vein = {
    overworld: [ //veinname, ores
        ["olivine", [["bentonite", 3], ["magnesite", 2], ["olivine", 3], ["glauconite_sand", 1]]],
        ["sapphire", [["almandine", 3], ["pyrope", 2], ["sapphire", 1], ["green_sapphire", 1]]],
        ["iron", [["goethite", 5], ["yellow_limonite", 2], ["hematite", 2], ["malachite", 1]]],
        ["lubricant", [["soapstone", 3], ["talc", 2], ["glauconite_sand", 2], ["pentlandite", 1]]],
        ["overworld_manganese", [["grossular", 3], ["spessartine", 2], ["pyrolusite", 2], ["tantalite", 1]]],
        ["copper_tin", [["chalcopyrite", 5], ["zeolite", 2], ["cassiterite", 2], ["realgar", 1]]],
        ["coal", [["coal", 3], ["coal", 3]]],
        ["copper", [["chalcopyrite", 5], ["iron", 2], ["pyrite", 2], ["copper", 2]]],
        ["overworld_magnetite", [["magnetite", 3], ["vanadium_magnetite", 2], ["gold", 1]]],
        ["lapis", [["lazurite", 3], ["sodalite", 2], ["lapis", 2], ["calcite", 1]]],
        ["galena", [["galena", 3], ["silver", 2], ["lead", 1]]],
        ["mica", [["kyanite", 3], ["mica", 2], ["bauxite", 2], ["pollucite", 1]]],
        ["cassiterite", [["tin", 4], ["cassiterite", 2]]],
        ["garnet", [["red_garnet", 3], ["yellow_garnet", 2], ["amethyst", 2], ["opal", 1]]],
        ["mineral_sand", [["basaltic_mineral_sand", 3], ["granitic_mineral_sand", 2], ["fullers_earth", 2], ["gypsum", 1]]],
        ["salts", [["rock_salt", 3], ["salt", 2], ["lepidolite", 1], ["spodumene", 1]]],
        ["overworld_redstone", [["redstone", 3], ["ruby", 2], ["cinnabar", 1]]],
        ["apatite", [["apatite", 3], ["tricalcium_phosphate", 2], ["pyrochlore", 1]]],
        ["garnet_tin", [["cassiterite_sand", 3], ["garnet_sand", 2], ["asbestos", 2], ["diatomite", 1]]],
        ["oilsands", [["oilsands", 3], ["oilsands", 2], ["oilsands", 1]]],
        ["diamond", [["graphite", 4], ["graphite", 3], ["diamond", 3], ["coal", 1]]],
        ["nickel", [["garnierite", 3], ["nickel", 2], ["cobaltite", 2], ["pentlandite", 1]]],
        ["overworld_quartz", [["nether_quartz", 1], ["certus_quartz", 0.75]]]
    ],
    nether: [
        ["tetrahedrite", [["tetrahedrite", 4], ["copper", 2], ["stibnite", 1]]],
        ["monazite", [["bastnasite", 3], ["monazite", 1], ["neodymium", 1]]],
        ["redstone", [["redstone", 3], ["ruby", 2], ["cinnabar", 1]]],
        ["saltpeter", [["saltpeter", 3], ["diatomite", 2], ["electrotine", 2], ["alunite", 1]]],
        ["beryllium", [["beryllium", 3], ["emerald", 2], ["thorium", 1]]],
        ["manganese", [["grossular", 3], ["pyrolusite", 2], ["tantalite", 1]]],
        ["molybdenum", [["wulfenite", 3], ["molybdenite", 2], ["molybdenum", 1], ["powellite", 1]]],
        ["banded_iron", [["goethite", 3], ["yellow_limonite", 2], ["hematite", 2], ["gold", 1]]],
        ["certus_quartz", [["quartzite", 3], ["certus_quartz", 2], ["barite", 1]]],
        ["topaz", [["blue_topaz", 3], ["topaz", 2], ["chalcocite", 2], ["bornite", 1]]],
        ["nether_quartz", [["nether_quartz", 3], ["quartzite", 1]]],
        ["sulfur", [["sulfur", 3], ["pyrite", 2], ["sphalerite", 1]]]
    ],
    end: [
        ["naquadah", [["naquadah", 2], ["naquadah", 3], ["naquadah", 2], ["plutonium", 1]]],
        ["end_magnetite", [["magnetite", 3], ["vanadium_magnetite", 2], ["chromite", 2], ["gold", 1]]],
        ["scheelite", [["scheelite", 3], ["tungstate", 2], ["lithium", 1]]],
        ["end_bauxite", [["bauxite", 2], ["ilmenite", 1], ["aluminium", 1]]],
        ["sheldonite", [["bornite", 3], ["cooperite", 2], ["platinum", 2], ["palladium", 1]]],
        ["end_pitchblende", [["pitchblende", 2], ["pitchblende", 3], ["pitchblende", 2], ["uraninite", 1]]],
    ]
};

function outputText(array) {
    let output = [];
    for (const ores of array) {
        output.push(checkException(ores[0], ores[1]));
    }
    return output;
};

function checkException(str, count) {
    const amount = count * 8;
    if (str === "copper" || str === "gold" || str === "iron") {
        return `${amount}x minecraft:raw_${str}`;
    } else {
        return `${amount}x gtceu:raw_${str}`;
    }
}


ServerEvents.recipes(event => {
    //machine recipe
    event.shaped("gtceu:lv_electric_sieve", ["ftf","mhm","cic"], {t: "gtceu:tin_single_cable", f: "exdeorum:iron_mesh", m: "gtceu:lv_electric_motor", h: "gtceu:lv_machine_hull", c: "#gtceu:circuits/lv", i: "minecraft:hopper"})

    const greg = event.recipes.gtceu;

    function registrySieveRecipe(id, output, eut, programNum, input) {
        if (output.length === 1) {
            greg.electric_sieve(`gtf:${id}_vein`)
            .itemInputs(`64x ${input}`)
            .itemOutputs(output[0])
            .EUt(eut)
            .duration(320)
            .circuit(programNum)
        } else if (output.length === 2) {
            greg.electric_sieve(`gtf:${id}_vein`)
            .itemInputs(`64x ${input}`)
            .itemOutputs(output[0], output[1])
            .EUt(eut)
            .duration(320)
            .circuit(programNum)
        } else if (output.length === 3) {
            greg.electric_sieve(`gtf:${id}_vein`)
            .itemInputs(`64x ${input}`)
            .itemOutputs(output[0], output[1], output[2])
            .EUt(eut)
            .duration(320)
            .circuit(programNum)
        } else if (output.length === 4) {
            greg.electric_sieve(`gtf:${id}_vein`)
            .itemInputs(`64x ${input}`)
            .itemOutputs(output[0], output[1], output[2], output[3])
            .EUt(eut)
            .duration(320)
            .circuit(programNum)
        }
    }

    //sieve
    let programNum = 0;
    vein.overworld.forEach(type => {
        programNum++;

        const output = outputText(type[1]);
        registrySieveRecipe(type[0], output, 24, programNum, "minecraft:gravel")
    });
    programNum = 0;
    vein.nether.forEach(type => {
        programNum++;

        const output = outputText(type[1]);
        registrySieveRecipe(type[0], output, 96, programNum, "minecraft:netherrack")
    });
    programNum = 0;
    vein.end.forEach(type => {
        programNum++;

        const output = outputText(type[1]);
        registrySieveRecipe(type[0], output, 384, programNum, "minecraft:end_stone")
    });
});