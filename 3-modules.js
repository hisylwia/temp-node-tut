// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (only share minimum)
const names = require('./4-names')

const sayHi_func = require('./5-utils')

const data = require('./6-alternative-flavor')
console.log(data)

require('./7-mind-grenade') // we didint need to assing it to some variable
//when you import a module, you invoke it.

sayHi_func("susan")
sayHi_func(names.john)
sayHi_func(names.peter) 