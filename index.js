const fs = require('fs');

const myDocument = 'Assignment_Tasks.txt';

console.log('=== Starting Task Operations ===');

const initialText = 'First step: Setting up the environment.';
const additionalText = ' Second step: Adding more details to the file.';

fs.writeFileSync(myDocument, initialText);
console.log('Step A: Document successfully created and initialized.');

const firstReadResult = fs.readFileSync(myDocument, 'utf-8');
console.log('Step B: Current Document Content ->', firstReadResult);

fs.appendFileSync(myDocument, additionalText);
console.log('Step C: Document updated with new text.');

const finalReadResult = fs.readFileSync(myDocument, 'utf-8');
console.log('Step D: Updated Document Content ->', finalReadResult);

fs.unlinkSync(myDocument);
console.log('Step E: Document has been deleted from the system.');

console.log('=== All Tasks Completed Successfully ===');