// Display the same prompt -> entered line -> result sequence as an interactive terminal.
export function terminalIO(lines,append){
 let index=0;
 const stdoutDecoder=new TextDecoder();
 const stderrDecoder=new TextDecoder();
 const writer=decoder=>({write(buffer){append(decoder.decode(buffer,{stream:true}));return buffer.length;}});
 return {
  stdout:writer(stdoutDecoder),stderr:writer(stderrDecoder),
  stdin:{stdin(){if(index>=lines.length)return null;const value=lines[index++];append(value+'\n');return value;}}
 };
}
