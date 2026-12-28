const myurl = new URL("https://example.com")

myurl.pathname = "/students"

console.log(myurl.pathname)


myurl.searchParams.append('101','dhruv')
myurl.searchParams.append('102','param')

console.log(myurl.searchParams.get('id'))
console.log(myurl.href)