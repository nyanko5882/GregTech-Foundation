
/*

    -  -  -  -  R  E  C  I  P  E     T  Y  P  E  S  -  -  -  -

*/
GTCEuStartupEvents.registry("gtceu:recipe_type", event => {
    event.create('high_temp_blasting')
        .category('easier')
        .setEUIO("none")
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.FURNACE)
        .setSlotOverlay(false, false, GuiTextures.BOX_OVERLAY)
});

/*

    -  -  -  -  M  A  C  H  I  N  E  S  -  -  -  -

*/
const $ParallelLogic = Java.loadClass('com.gregtechceu.gtceu.api.recipe.modifier.ParallelLogic')
const $ContentModifier = Java.loadClass('com.gregtechceu.gtceu.api.recipe.content.ContentModifier')
function fixedParallel(machine, recipe, maxParallel) {
  // 素材・出力に余裕がある範囲で、最大 maxParallel まで
  let n = $ParallelLogic.getParallelAmountWithoutEU(machine, recipe, maxParallel)
  if (n <= 1) return ModifierFunction.IDENTITY
  return ModifierFunction.builder()
    .modifyAllContents($ContentModifier.multiplier(n))
    .parallels(n)
    .build()
}
GTCEuStartupEvents.registry('gtceu:machine', event => {
   event.create("gtf:high_temperature_blast_furnace", "multiblock")
        ["tooltips(java.util.List)"]([
            Component.translatable('gtf.htbf.tooltip.1')
        ])
        .rotationState(RotationState.ALL)
        .recipeTypes("gtceu:primitive_blast_furnace")
        .recipeModifiers([GTRecipeModifiers.OC_NON_PERFECT_SUBTICK])
        .recipeModifiers([(machine, recipe) => fixedParallel(machine, recipe, 8, false)])
        .appearanceBlock(() => Block.getBlock("gtf:high_alumina_firebricks"))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle("  bbb  ","       ","       ","       ","       ","       ","       ","       ")
            .aisle(" bbbbb ","  bbb  ","  bbb  ","  bbb  ","       ","       ","       ","       ")
            .aisle("bbbbbbb"," b   b "," b   b "," b   b ","  bbb  ","  bbb  ","   b   ","   b   ")
            .aisle("bbbbbbb"," i   o "," i   o "," b   b ","  b b  ","  b b  ","  b b  ","  b b  ")
            .aisle("bbbbbbb"," b   b "," b   b "," b   b ","  bbb  ","  bbb  ","   b   ","   b   ")
            .aisle(" bbbbb ","  b@b  ","  bbb  ","  bbb  ","       ","       ","       ","       ")
            .aisle("  bbb  ","       ","       ","       ","       ","       ","       ","       ")
            .where("@", Predicates.controller(Predicates.blocks(definition.get())))
            .where("i", Predicates.ability(PartAbility.IMPORT_ITEMS).setPreviewCount(2).setMinGlobalLimited(1).setMaxGlobalLimited(2)
                .or(Predicates.blocks("gtf:high_alumina_firebricks"))
            )
            .where("o", Predicates.ability(PartAbility.EXPORT_ITEMS).setPreviewCount(2).setExactLimit(2)
                .or(Predicates.blocks("gtf:high_alumina_firebricks"))
            )
            .where("b", Predicates.blocks("gtf:high_alumina_firebricks"))
            .where(" ", Predicates.air())
            .build())
            .workableCasingModel("kubejs:block/alumina_brick","gtceu:block/multiblock/primitive_blast_furnace")
})