const fs = require('fs');
const path = require('path');

const componentName = process.argv[2];

if (!componentName) {
  console.error('❌ Please provide a component name.');
  console.error('Example: npm run generate type-details');
  process.exit(1);
}

const kebabName = componentName.toLowerCase();
const componentDir = path.join('src', 'components', kebabName);

if (fs.existsSync(componentDir)) {
  console.error(`❌ Component "${kebabName}" already exists.`);
  process.exit(1);
}

fs.mkdirSync(componentDir, { recursive: true });

// TSX
fs.writeFileSync(
  path.join(componentDir, `${kebabName}.tsx`),
  `import { Component, h } from '@stencil/core';

@Component({
  tag: '${kebabName}',
  styleUrl: '${kebabName}.css',
  shadow: true,
})
export class ${toPascalCase(componentName)} {
  render() {
    return (
      <div>
        <p>Hello from ${toPascalCase(componentName)}!</p>
      </div>
    );
  }
}

function toPascalCase(str) {
  return str
    .split(/[-_]/)
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
    .join('');
}`
);

// CSS
fs.writeFileSync(
  path.join(componentDir, `${kebabName}.css`),
  `:host {
  display: block;
}`
);

console.log(`✅ Component "${kebabName}" created at src/components/${kebabName}`);
