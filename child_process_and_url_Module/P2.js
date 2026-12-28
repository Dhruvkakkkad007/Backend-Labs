const {spawn} = require('child_process')


const child = spawn('cmd',["/c","dir"]);


child.stdout.on('data',(data)=>{
    console.log(data.toString())
})


child.stderr.on('data',(data)=>{
    console.log(data.toString())
})

child.on("close", (code) => {
    console.log("Process completed with code:", code);
});