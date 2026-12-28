const {URL} = require('url')
//URL is a class -> make its object
const myurl = new URL( "https://example.com:8080/student?id=101&name=Dhruv")


console.log(myurl.protocol)
console.log(myurl.hostname)
console.log(myurl.pathname)
console.log(myurl.port)

console.log(myurl.searchParams.get('id'))
console.log(myurl.searchParams.get('name'))