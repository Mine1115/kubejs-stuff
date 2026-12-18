ServerEvents.recipes(event => {
  event.shapeless('minecraft:honey_bottle', [
    'kubejs:sap_bottle',
    'minecraft:sugar',
  ])
  event.shapeless('minecraft:sap_bottle', [
    'minecraft:glass_bottle',
    'minecraft:stripped_oak_log',
  ])
  event.replaceInput(
    { output: 'mega_showdown:tera_orb' },
    'minecraft:calibrated_sculk_sensor',
    Ingredient.of('minecraft:amethyst_shard')
  )

})