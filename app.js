const express = require('express');
const app = express();
const port=8081;
app.get('/test-ec2', (req, res)=>{
    res.json({
        code:200,
        status:"success",
        message:"aws ec2 connection done happily! new lines are added!!"
    })
})


app.listen(port,()=>{
    console.log(`app listen to the port ${port}`)
})