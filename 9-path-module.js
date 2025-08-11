const path = require('path')

console.log(path.sep) // path.sep → İşletim sisteminin klasör ayırıcı (separator) karakteri.
// windowx -> \       ,      mac/linux -> /

const filePath = path.join('/content/', 'subfolder', 'test.txt') // path.join() → Parçaları birleştirerek geçerli bir dosya yolu oluşturur.
console.log(filePath) //returns the normalized path, removeus unnecessary / 

const base = path.basename(filePath)
console.log(base) // test.txt

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(absolute) // /Users/azrapirnaz/Desktop/tutorial/content/subfolder/test.txt

// __dirname örneğin: /Users/azrapirnaz/Desktop/tutorial
// path.resolve bunu diğer parçalarla birleştirir: /Users/azrapirnaz/Desktop/tutorial/content/subfolder/test.txt

/* 
join → Göreceli (relative) yol döner
resolve → Her zaman absolute (tam) yol döner */