/*

    -  -  -  -  R  E  C  I  P  E     T  Y  P  E  S  -  -  -  -

*/
GTCEuStartupEvents.registry("gtceu:recipe_type", event => {
    event.create('electric_sieve')
        .category('resources')
        .setEUIO('in')
        .setMaxIOSize(2, 8, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.COMPRESSOR)
        .setSlotOverlay(false, false, GuiTextures.BOX_OVERLAY)
});

/*

    -  -  -  -  M  A  C  H  I  N  E  S  -  -  -  -

*/
GTCEuStartupEvents.registry('gtceu:machine', event => {
    event.create('electric_sieve', 'simple')
        .tiers(GTValues.LV, GTValues.MV, GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV)
        .definition((tier, builder) => {
            builder
                .recipeType('electric_sieve')
                .rotationState(RotationState.NON_Y_AXIS)
                .workableTieredHullModel("kubejs:block/electric_sieve")
        })
})