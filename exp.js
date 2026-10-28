console.log("A")

function test(){
const pro=new Promise((resolve, reject) => {
     resolve.then(console.log("B"))
     reject.then(console.log("reject the test"))
     
})

}

setInterval(()=>{
   console.log("c") 
},2000)

console.log("D")