import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.jsx')) results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
let count = 0;
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let original = content;
  
  // Replace ">// text<" and "> // text<" with ">text<" 
  // We match exactly one or more spaces before // just in case, but usually it's ">// "
  content = content.replace(/>(\s*)\/\/\s*([^<]+?)</g, '>$1$2<');
  
  if (original !== content) {
    fs.writeFileSync(f, content, 'utf8');
    console.log('Updated', f);
    count++;
  }
});
console.log('Total files updated:', count);
