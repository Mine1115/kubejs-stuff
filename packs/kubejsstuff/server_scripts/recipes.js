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
  event.shaped(
    Item.of('create:blaze_burner', 1),
    [
      'BBB',
      'BAB',
      'BBB'
    ],
    {
      A: 'create:empty_blaze_burner',
      B: 'minecraft:blaze_powder',
    }
  )

})