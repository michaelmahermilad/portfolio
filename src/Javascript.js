export  function  find(cach){
let final={
    ten:0,
    five:0,
    two:0
}
final.ten= parseInt(cach /10) 
cach= cach % 10
final.five= parseInt(cach /5) 
cach= cach -final.five *5
final.two= parseInt(cach /2)
cach= cach -final.two *2
console.log(final)
return final
}