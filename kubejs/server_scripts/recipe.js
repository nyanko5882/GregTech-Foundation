ServerEvents.recipes(event => {
    const greg = event.recipes.gtceu;
    //bone meal
    event.shapeless("minecraft:white_dye", ["minecraft:bone_meal"]);

    //chest and stick's simple recipes
    event.shaped("4x minecraft:chest", ["lll","l l","lll"], {l :"#minecraft:logs"});
    event.shaped("16x minecraft:stick", [" l "," l ","   "], {l: "#minecraft:logs"});

    //aluminum bricks
    greg.mixer("gtf:alumina_clay_dust")
    .itemInputs("2x gtceu:fireclay_dust", "gtceu:bauxite_dust")
    .itemOutputs("2x gtceu:alumina_fireclay_dust")
    .duration(100)
    .circuit(1)
    .EUt(24);
    greg.compressor("gtf:alumina_compressed_clay")
    .itemInputs("gtceu:alumina_fireclay_dust")
    .itemOutputs("gtf:high_alumina_fireclay")
    .duration(120)
    .EUt(16);
    event.blasting("gtf:high_alumina_firebrick", "gtf:high_alumina_fireclay").cookingTime(200).xp(0.5);
    event.shaped("gtf:high_alumina_firebricks", ["bb ","bb ","   "], {b: "gtf:high_alumina_firebrick"});

    //imperfect wrought iron
    event.smelting("gtceu:imperfect_wrought_iron_ingot", "minecraft:iron_ingot").xp(0.1);
    event.smelting("gtceu:imperfect_wrought_iron_dust", "gtceu:iron_dust").xp(0.1);

    greg.primitive_blast_furnace("wrought_iron/imperfect_ingot")
    .itemInputs("gtceu:imperfect_wrought_iron_ingot")
    .itemOutputs("gtceu:wrought_iron_ingot")
    .duration(800)
    greg.primitive_blast_furnace("wrought_iron/imperfect_dust")
    .itemInputs("gtceu:imperfect_wrought_iron_dust")
    .itemOutputs("gtceu:wrought_iron_dust")
    .duration(800)
    greg.primitive_blast_furnace("wrought_iron/imperfect_block")
    .itemInputs("gtceu:imperfect_wrought_iron_block")
    .itemOutputs("gtceu:wrought_iron_block")
    .duration(7200)

    //high-temp blast furnace
    event.shaped("gtceu:high_temperature_blast_furnace", ["hrs","pfr","drs"], {h: "#forge:tools/hammers", r: "gtceu:steel_rod", s: "gtceu:steel_screw", p: "gtceu:steel_plate", f: "gtceu:primitive_blast_furnace", d: "#forge:tools/screwdrivers"})
    .damageIngredient("#forge:tools/hammer", 2)
    .damageIngredient("#forge:tools/screwdrivers", 4)
    
    //toms simple storage mod
    event.shaped("toms_storage:ts.inventory_connector", ["cic","i i","cic"], {c: "#forge:chests/wooden", i: "#forge:ingots/iron"});
    event.shaped("toms_storage:ts.storage_terminal", ["cic","i i","cic"], {c: "#forge:chests/wooden", i: "#forge:plates/iron"});
    event.shaped("8x toms_storage:ts.inventory_cable", ["sss","ici","sss"], {s: "#forge:rods/wooden", i: "#forge:ingots/iron", c: "#forge:chests/wooden"});
    event.shaped("toms_storage:ts.inventory_cable_framed", ["s s"," c ","s s"], {s: "#forge:rods/wooden", c: "toms_storage:ts.inventory_cable"});
    event.shaped("toms_storage:ts.crafting_terminal", ["ccc","ptp","ccc"], {c: "minecraft:crafting_table", p: "#forge:plates/red_alloy", t: "toms_storage:ts.storage_terminal"});
});