import { Sandbox } from "@vercel/sandbox";
import type { AnyAaaaRecord } from "node:dns";

let output;

export async function codeRunner(command:any,code:any){
  
      const sandbox = await Sandbox.create({
          persistent: false,
      });

    console.log("Sandbox created");

    const result = await sandbox.runCommand({
      cmd: command.cmd,
      args: [command.args,code],
    });
     output=await result.stdout()
     console.log(output);
     

    await sandbox.stop();
    console.log("Sanbox stopped");
    
    
    return output

}