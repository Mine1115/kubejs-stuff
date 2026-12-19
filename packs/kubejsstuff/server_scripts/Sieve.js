var meshs = ["exdeorum:string_mesh", "exdeorum:flint_mesh", "exdeorum:iron_mesh", "exdeorum:golden_mesh", "exdeorum:diamond_mesh", "exdeorum:netherite_mesh"]

ServerEvents.recipes(event => {
    //event.remove({type: "exdeorum:sieve", ingrediant: "exdeorum:crushed_deepslate"})

    for (var i=0; i<meshs.length;i++) {
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:red_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
                event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:rawst_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:tamato_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
                event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:colbur_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_end_stone"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "kubejs:dragon_fang"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:chople_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:yache_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:hearty_grains"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:chesto_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:babiri_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:medicinal_leek"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:grepa_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:hondew_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:qualot_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:kelpsy_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:pomeg_berry"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:yellow_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:blue_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:green_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:pink_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:black_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:white_apricorn_seed"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.08
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:vivichoke_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.04
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:dirt"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:revival_herb"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.02
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:keystone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.005*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:mega_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:sparkling_stone_light"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.005*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:sparkling_stone_dark"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.005*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:blank_z"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:wishing_star"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.01*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:max_mushroom"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.01*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:everstone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:float_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:hard_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:fire_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:water_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:thunder_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:leaf_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:moon_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:sun_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:shiny_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:dusk_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:dawn_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:ice_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:crushed_deepslate"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:oval_stone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.1*(i+1)
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:normal_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:fire_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:water_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:grass_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:electric_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:ice_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:fighting_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:poison_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:ground_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:flying_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:psychic_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:bug_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:rock_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:ghost_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:dragon_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:dark_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:steel_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1+i,
                "id": "cobblemon:fairy_gem"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0+i,
                "p": 0.25
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:amethyst_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mega_showdown:stellar_tera_shard"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.025*i
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "exdeorum:dust"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mysticalagriculture:prosperity_shard"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.15
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:soul_sand"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "mysticalagriculture:soulium_dust"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.15
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:sand"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:tumblestone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.15
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:sand"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:black_tumblestone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.15
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:sand"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:sky_tumblestone"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.15
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:red_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:blue_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:cyan_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:pink_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:green_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
        event.custom({
            "type": "exdeorum:sieve",
            "ingredient": {
                "item": "minecraft:moss_block"
            },
            "mesh": {
                "item": meshs[i]
            },
            "result": {
                "count": 1,
                "id": "cobblemon:white_mint_seeds"
            },
            "result_amount": {
                "type": "minecraft:binomial",
                "n": 1.0,
                "p": 0.10
            }
        })
    }
})
