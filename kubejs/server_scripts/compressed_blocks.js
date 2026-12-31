const recipe = [
    ["stone", "cobblestone"],
    ["cobblestone", "gravel"],
    ["gravel", "sand"],
    ["sand", "dust"],
    ["netherrack", "crushed_netherrack"],
    ["end_stone", "crushed_end_stone"]
]
ServerEvents.recipes(event => {
    const greg = event.recipes.gtceu;
    let eu;
    for (let i = 1; i < 9; i++) {
        for (const array of recipe) {
            eu = 4 ** (i - 1);
            greg.forge_hammer(`breaking_${array[0]}_tier${i}`)
            .itemInputs(`gtf:compressed_${array[0]}_${i}`)
            .itemOutputs(`gtf:compressed_${array[1]}_${i}`)
            .duration(60)
            .EUt(16 * eu)
        }
    }
})