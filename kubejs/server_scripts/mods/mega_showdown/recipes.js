ServerEvents.recipes(allthemods => {
  allthemods.remove({ id: 'mega_showdown:mega_stones/legends_za/scolipite' })
  allthemods.shaped('mega_showdown:scolipite', [
    ' c ',
    'gmh',
    ' u '
  ], {
    c: 'cobblemon:silver_powder',
    m: 'mega_showdown:mega_stone',
    u: '#c:gems/diamond',
    g: 'cobblemon:bug_gem',
    h: 'cobblemon:poison_gem'
  }).id('mega_showdown:mega_stones/legends_za/scolipite')
})
