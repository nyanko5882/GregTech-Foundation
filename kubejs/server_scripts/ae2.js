ServerEvents.recipes(event => {
    const greg = event.recipes.gtceu;

    //sky stone contains iron
    greg.alloy_smelter("sky_stone_contains_iron/iron_ingot")
    .itemInputs("2x #forge:ingots/iron", "ae2:sky_dust")
    .itemOutputs("2x gtceu:skystone_contains_iron_ingot")
    .duration(160)
    .EUt(16)
    greg.alloy_smelter("sky_stone_contains_iron/iron_dust")
    .itemInputs("2x #forge:dusts/iron", "ae2:sky_dust")
    .itemOutputs("2x gtceu:skystone_contains_iron_ingot")
    .duration(160)
    .EUt(16)

    //processor presses
    greg.bender("silicon_press")
    .itemInputs("8x gtceu:skystone_contains_iron_plate")
    .circuit(11)
    .itemOutputs("ae2:silicon_press")
    .duration(1600)
    .EUt(24)
    greg.bender("logic_press")
    .itemInputs("8x gtceu:skystone_contains_iron_plate")
    .circuit(12)
    .itemOutputs("ae2:logic_processor_press")
    .duration(1600)
    .EUt(24)
    greg.bender("calculation_press")
    .itemInputs("8x gtceu:skystone_contains_iron_plate")
    .circuit(13)
    .itemOutputs("ae2:calculation_processor_press")
    .duration(1600)
    .EUt(24)
    greg.bender("engineering_press")
    .itemInputs("8x gtceu:skystone_contains_iron_plate")
    .circuit(14)
    .itemOutputs("ae2:engineering_processor_press")
    .duration(1600)
    .EUt(24)

    //fluix processor
    event.custom({
        "type": "ae2:inscriber",
        "ingredients": {
            "bottom": {"item": "gtf:printed_sky_silicon"},
            "middle": {"item": "gtceu:sky_fluix_dust"},
            "top": {"item": "gtf:printed_fluix_processor"}
        },
        "mode": "press",
        "result": {"item": "gtf:fluix_processor"}
    })
    event.custom({
        "type": "ae2:inscriber",
        "ingredients": {
            "middle": {"item": "gtf:sky_silicon"},
            "top": {"item": "ae2:silicon_press"}
        },
        "mode": "inscribe",
        "result": {"item": "gtf:printed_sky_silicon"}
    })
    event.custom({
        "type": "ae2:inscriber",
        "ingredients": {
            "middle": {"item": "ae2:fluix_slab"},
            "top": {"item": "gtf:fluix_processor_press"}
        },
        "mode": "inscribe",
        "result": {"item": "gtf:printed_fluix_processor"}
    })

    //sky silicon
    greg.alloy_smelter("ae2/sky_silicon")
    .itemInputs("2x #forge:dusts/certus_quartz", "ae2:sky_dust")
    .itemOutputs("2x gtf:sky_silicon")
    .duration(80)
    .EUt(16)

    //======================
    // C O M P O N E N T S
    //======================
    
    //remove
    event.remove({"id": "ae2:network/cells/item_storage_components_cell_1k_part"});
    event.remove({"id": "ae2:network/cells/item_storage_components_cell_4k_part"});
    event.remove({"id": "ae2:network/cells/item_storage_components_cell_16k_part"});
    event.remove({"id": "ae2:network/cells/item_storage_components_cell_64k_part"});
    event.remove({"id": "ae2:network/cells/item_storage_components_cell_256k_part"});

    //1k
    greg.assembler("ae2_components/1k")
    .itemInputs("4x minecraft:redstone", "4x #forge:gems/certus_quartz", "ae2:logic_processor")
    .itemOutputs("2x ae2:cell_component_1k")
    .EUt(16)
    .duration(320)

    //4k
    greg.assembler("ae2_components/4k")
    .itemInputs("4x minecraft:redstone", "3x ae2:cell_component_1k", "ae2:calculation_processor", "ae2:quartz_glass")
    .itemOutputs("2x ae2:cell_component_4k")
    .EUt(16)
    .duration(480)

    //16k
    greg.assembler("ae2_components/16k")
    .itemInputs("4x minecraft:glowstone_dust", "3x ae2:cell_component_4k", "ae2:calculation_processor", "ae2:quartz_glass")
    .itemOutputs("2x ae2:cell_component_16k")
    .EUt(16)
    .duration(480)
    greg.circuit_assembler("ae2_components/16k_shortcut")
    .itemInputs("gtf:fluix_processor", "#gtceu:circuits/ulv", "4x minecraft:redstone", "ae2:quartz_glass")
    .inputFluids("gtceu:skystone_contains_iron 144")
    .itemOutputs("2x ae2:cell_component_16k")
    .duration(320)
    .EUt(24)

    //64k
    greg.assembler("ae2_components/64k")
    .itemInputs("4x minecraft:glowstone_dust", "3x ae2:cell_component_16k", "ae2:calculation_processor", "ae2:quartz_glass")
    .itemOutputs("2x ae2:cell_component_64k")
    .EUt(16)
    .duration(480)
    greg.circuit_assembler("ae2_components/64k_shortcut")
    .itemInputs("2x gtf:fluix_processor", "#gtceu:circuits/lv", "8x minecraft:redstone", "ae2:quartz_vibrant_glass")
    .inputFluids("gtceu:skystone_contains_iron 144")
    .itemOutputs("2x ae2:cell_component_64k")
    .duration(320)
    .EUt(96)

    //64k
    greg.assembler("ae2_components/256k")
    .itemInputs("4x ae2:sky_dust", "3x ae2:cell_component_64k", "ae2:calculation_processor", "ae2:quartz_glass")
    .itemOutputs("2x ae2:cell_component_256k")
    .EUt(16)
    .duration(480)
    greg.circuit_assembler("ae2_components/256k_shortcut")
    .itemInputs("4x gtf:fluix_processor", "#gtceu:circuits/mv", "8x gtceu:energium_dust", "2x ae2:quartz_vibrant_glass")
    .inputFluids("gtceu:skystone_contains_iron 288")
    .itemOutputs("2x ae2:cell_component_256k")
    .duration(320)
    .EUt(384)
})