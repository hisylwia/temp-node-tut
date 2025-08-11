// npm - global command, comes with node. (Node Package Manager) Node.js ile birlikte gelen paket yöneticisidir.
// npm --version

// local dependency - use it only in this particular project
// npm i <packageName>

// global dependency - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

//package.json - manifest file (stores important info about project/package)
// manuel approach (create package.json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

const _ = require('lodash')

const items = [1, [2, [3, [4]]]]

const newItems = _.flattenDeep(items)    // lodash has flattenDeep
console.log(newItems)      // [ 1, 2, 3, 4 ]