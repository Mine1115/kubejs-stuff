ServerEvents.recipes(event => {
  event.shapeless('minecraft:honey_bottle', [
    'kubejs:sap_bottle',
    'minecraft:sugar'
  ])
  event.shapeless('kubejs:sap_bottle', [
    'minecraft:glass_bottle',
    'minecraft:stripped_oak_log'
  ])
  event.shapeless(Item.of('minecraft:amethyst_shard', 4), [
    'minecraft:amethyst_block'
  ])
  event.shapeless(Item.of('minecraft:dirt', 1), [
    'minecraft:coarse_dirt'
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
  event.shaped(
    Item.of('minecraft:blaze_rod', 1),
    [
      ' B ',
      'BAB',
      ' B '
    ],
    {
      A: 'minecraft:stick',
      B: 'minecraft:blaze_powder',
    }
  )
})