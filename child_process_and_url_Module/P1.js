const child_process = require('child_process')

child_process.exec('node -v',(error,stdout,stderr) => {
    if(error){
        console.log(error.message);
        return;
    }

    if(stderr){
        console.log(stderr);
    }

    console.log("Nodejs version:",stdout);
})
// exec() runs a command through a shell and collects its output. It buffers the output in memory,
//  so it is suitable for commands with relatively small outputs.