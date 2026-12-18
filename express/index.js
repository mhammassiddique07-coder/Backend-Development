let express=require("express");
let app=express();
app.use(express.json());
app.get("/",(req,res)=>{
    res.send(
        {status:1,
            msg:"hello this is express learning "
        }
    )
})
app.get("/abc",(req,res)=>{
    res.send(
        {status:1,
            msg:"this is the abc page"
        }
    )
})
app.post("/login",(req,res)=>{
    console.log(req.body)
    res.send(
        {status:1,
            msg:"login api is working",
            bodyData:req.body,
            queryData:req.query

        }
    )
})

app.get("/newss/:id",(req,res)=>{
    let currentId=req.params.id
    res.send(
      "news api is working" + currentId
       
    )
})
app.get("/loginn",(req,res)=>{
    
    res.status(200).json(
        {status:1,
            msg:"login api is working",
            bodyData:req.body,
            queryData:req.query

        }
    )
        
    
})


app.listen("8000");