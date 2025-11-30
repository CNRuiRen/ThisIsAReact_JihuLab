// 批量重命名文件：

const fs = require('fs');
const path = require('path');

function renameJsToJsx(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      renameJsToJsx(filePath);
    } else if (file.endsWith('.js')) {
      // 读取文件内容检查是否包含 JSX
      const content = fs.readFileSync(filePath, 'utf8');
      if (content.includes('</') || content.includes('/>') || content.includes('React')) {
        const newFilePath = filePath.replace('.js', '.jsx');
        fs.renameSync(filePath, newFilePath);
        console.log(`Renamed: ${filePath} -> ${newFilePath}`);
      }
    }
  });
}

// 重命名 src 目录下的所有包含 JSX 的 .js 文件
renameJsToJsx(path.join(__dirname, 'src'));