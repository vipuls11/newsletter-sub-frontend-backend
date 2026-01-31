const express = require("express");
const bodyParser = require("body-parser")
const cors = require('cors')


const app = express();
const port = process.env.PORT || 2000;

//Middle
app.use(cors());
app.use(bodyParser.json())
//POST endpoint
app.post('/api/data', async(req, res)=>{
try {
    const {name, age} = req.body;
    if(name && age){
        res.status(200).json({
            message: 'Data received successfully',
            data: {name, age}
           
        }
    );
    }

} catch (error) {
    res.status(400).json({
        message:"Invalid data"
    })
}
});


app.listen(port, ()=>{
    console.log(`server running on https:localhost:${port}`);
})