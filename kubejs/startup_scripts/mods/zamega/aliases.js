let $ZaMegaAliasRegistries = Java.loadClass("net.minecraft.core.registries.BuiltInRegistries")
let $ZaMegaAliasLocation = Java.loadClass("net.minecraft.resources.ResourceLocation")

$ZaMegaAliasRegistries.ITEM.addAlias(
  $ZaMegaAliasLocation.fromNamespaceAndPath("mega_showdown", "absolitez"),
  $ZaMegaAliasLocation.fromNamespaceAndPath("mega_showdown", "absolite_z")
)
