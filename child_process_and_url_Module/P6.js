//import EventEmitter
const EventEmitter = require('events')

// Create an EventEmitter instance
const emitter = new EventEmitter();

//Register the event
emitter.on('greet',(name = 'Guest') => {
    console.log(`Hello ${name}`);
})

// Trigger the event 
emitter.emit('greet')
emitter.emit('greet','Dhruv')