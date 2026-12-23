import test from 'node:test';
import assert from 'node:assert/strict';
import {terminalIO} from '../terminal-io.js';
const bytes=text=>new TextEncoder().encode(text);
test('input shows its prompt and supplied value before a later print result',()=>{
 let output='';const io=terminalIO(['2.5'],text=>output+=text);
 io.stdout.write(bytes('Kilometers: '));assert.equal(io.stdin.stdin(),'2.5');io.stdout.write(bytes('2500\n'));
 assert.equal(output,'Kilometers: 2.5\n2500\n');assert.equal(io.stdin.stdin(),null);
});
test('input preserves empty lines and Unicode split across output writes',()=>{
 let output='';const io=terminalIO(['','Sam'],text=>output+=text);const pound=bytes('£');
 io.stdout.write(pound.slice(0,1));io.stdout.write(pound.slice(1));io.stdout.write(bytes(' amount: '));assert.equal(io.stdin.stdin(),'');
 io.stdout.write(bytes('Name: '));assert.equal(io.stdin.stdin(),'Sam');
 assert.equal(output,'£ amount: \nName: Sam\n');
});
