let $FossilQuestsAPI = Java.loadClass("dev.ftb.mods.ftbquests.api.FTBQuestsAPI")

let fossilDigSiteTasks = {
  "prehistoric_birch_tree": "3EC2183E0E3ABC0E",
  "prehistoric_dripstone_oasis": "1CF85835843444F7",
  "prehistoric_enhydro_agate": "52FEB622BBC23196",
  "prehistoric_eroded_pillar": "308578AF695D5315",
  "prehistoric_frozen_pond": "19A6F04680C7BEDD",
  "prehistoric_frozen_spike": "7D7EA8E08231D7A5",
  "prehistoric_hydrothermal_vents": "519354800E543A31",
  "prehistoric_lush_den": "49C0D7AC4F3F79D2",
  "prehistoric_mossy_pond": "6201B814119EEDCD",
  "prehistoric_mud_pit": "0379DB2D48F8AB8E",
  "prehistoric_oak_tree": "146FBA0C4F4C3CBE",
  "prehistoric_powdered_deposit": "1AB7BA37FF93CBFA",
  "prehistoric_preserved_skeleton": "33F719EA54B246B3",
  "prehistoric_rooted_pit": "3EC426F1D78BCC3F",
  "prehistoric_sandy_den": "38DC13E31EDCFC29",
  "prehistoric_spruce_tree": "42F4BEFB288B0BDF",
  "prehistoric_submerged_impact": "38FADF493990E326",
  "prehistoric_submerged_spike": "4459D350D850672B",
  "prehistoric_sunscorched_den": "5AF8393AD5F276E2",
  "prehistoric_sunscorched_remains": "08955024D52C53B2",
  "prehistoric_suspicious_mound": "21BAC8843D7DB422",
  "prehistoric_underwater_fissure": "1D9E47D454EF8255",
  "prehistoric_vibrant_hydrothermal_vents": "7342CFD7B7611AC5"
}

let fossilBrushableBlocks = ['minecraft:suspicious_sand', 'minecraft:suspicious_gravel', 'lootr:suspicious_sand', 'lootr:suspicious_gravel']

BlockEvents.rightClicked(event => {
  if (event.level.isClientSide()) return
  if (!event.item.hasTag('c:tools/brush')) return
  let blockId = String(event.block.id)
  if (fossilBrushableBlocks.indexOf(blockId) < 0) return
  let data = event.block.entityData
  if (data == null || !data.contains('LootTable')) return
  let lootTable = String(data.getString('LootTable'))
  let match = lootTable.match(/^cobblemon:fossils\/(?:common|uncommon)\/(prehistoric_[a-z_]+)$/)
  if (match == null) return
  let taskId = fossilDigSiteTasks[match[1]]
  if (taskId == null) return
  let questFile = $FossilQuestsAPI.api().getQuestFile(false)
  let teamDataOpt = questFile.getTeamData(event.player)
  if (teamDataOpt.isEmpty()) return
  let teamData = teamDataOpt.get()
  let task = questFile.getTask(questFile.getID(taskId))
  if (task == null || teamData.isCompleted(task)) return
  teamData.addProgress(task, 1)
})
