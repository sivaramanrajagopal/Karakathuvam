const fs = require('fs');

// Read the file
let content = fs.readFileSync('src/VedicAstrologyApp.tsx', 'utf8');

// Find the duplicate section and remove it
// The duplicate section starts around line 354 and goes to around line 670
const lines = content.split('\n');
const cleanLines = [];

let inDuplicateSection = false;
let braceCount = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Check if we're entering the duplicate section
  if (line.includes('get: \'பெறு\',') && i > 350) {
    inDuplicateSection = true;
    continue;
  }
  
  // Check if we're exiting the duplicate section
  if (inDuplicateSection && line.includes('// UI Labels')) {
    inDuplicateSection = false;
    cleanLines.push(line);
    continue;
  }
  
  // Skip lines in duplicate section
  if (inDuplicateSection) {
    continue;
  }
  
  cleanLines.push(line);
}

// Write the cleaned content
fs.writeFileSync('src/VedicAstrologyApp.tsx', cleanLines.join('\n'));
console.log('Duplicate section removed successfully');
