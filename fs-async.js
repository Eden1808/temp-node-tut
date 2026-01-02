const {readFile,writeFile} = require('fs');

readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err)
    return;
    }
   const first = result;
   readFile('./content/subfolder/second.txt','utf-8',(err,result)=>{
     if(err){
        console.log(err)
    return;
    }
   const second = resul
   t;
   console.log('Hello')
   writeFile('./content/result-async.txt',`Here is the result: ${first},${second}`,(err,result)=>{
    if(err){
        console.log(err)
    return;
    }
   })
   })
})
console.log('Hey')