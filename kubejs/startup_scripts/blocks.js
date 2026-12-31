const compressed = [
    ["stone", 8, "minecraft:block/stone"],
    ["cobblestone", 8, "minecraft:block/cobblestone"],
    ["netherrack", 6, "minecraft:block/netherrack"],
    ["end_stone", 16, "minecraft:block/end_stone"],
    ["gravel", 6.4, "minecraft:block/gravel"],
    ["crushed_netherrack", 4, "exdeorum:block/crushed_netherrack"],
    ["crushed_end_stone", 4, "exdeorum:block/crushed_end_stone"],
    ["dust", 6, "exdeorum:block/dust"],
    ["sand", 6, "minecraft:block/sand"]
];

StartupEvents.registry("block", event => {
    event.create("gtf:high_alumina_firebricks")
    .textureAll("kubejs:block/alumina_brick")
    .hardness(4.0)
    .resistance(4.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('minecraft:needs_iron_tool');
    
    for (const array of compressed) {
        for (let i = 0; i < 8; i++) {
            event.create(`gtf:compressed_${array[0]}_${i + 1}`)
            .textureAll(array[2])
            .color(0xeeeeee - (0x111111 * i))
            .hardness(Math.pow(2, i) * array[1])
            .requiresTool(true)
            .tagBlock('minecraft:mineable/pickaxe')
            .tagBlock('minecraft:needs_diamond_tool');
        };
    };
})