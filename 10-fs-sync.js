const {readFileSync, writeFileSync} = require('fs'); // fs: file system
console.log('start')

/*const fs = require('fs');
fs.read */

const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

writeFileSync('./content/result-sync.txt', 
`here is the result: ${first}, ${second}`,
{flag: 'a'} // dosyaya ekleme (append) yapılır, üzerine yazılmaz.
)    // cretaed result-sync.txt in content and write in it

console.log("done with this task")
console.log("starting the next one")

/* çıktı:
start
done with this task
starting the next one 
sebep: senkron olması */