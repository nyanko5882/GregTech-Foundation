GTCEuStartupEvents.registry("gtceu:material", event => {
    event.create("alumina_fireclay")
    .color(0xE8C6A0)
    .secondaryColor(0xB89670)
    .dust()
    .components("2x clay", "bauxite")
    event.create("imperfect_wrought_iron")
    .color(0xdddddd)
    .secondaryColor(0x622c1b)
    .components("iron")
    .dust()
    .ingot()
    .iconSet("METALLIC")

    //skystone iron
    event.create("skystone_contains_iron")
    .color(0x888888)
    .secondaryColor(0x88adad)
    .dust()
    .ingot()
    .fluid()
    .flags(
        GTMaterialFlags.GENERATE_PLATE
    )
    .iconSet("METALLIC")

    //sky fluix crystal
    event.create("sky_fluix")
    .color(0x915dcd)
    .dust()
    .gem()
    .flags(
        GTMaterialFlags.GENERATE_PLATE,
        GTMaterialFlags.GENERATE_FRAME,
        GTMaterialFlags.GENERATE_ROD,
        GTMaterialFlags.GENERATE_BOLT_SCREW
    )
})