const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const { v4: uuidv4 } = require('uuid');  //UUID FOR UNIQUE ID CREATION
const methodOverride=require("method-override");


app.use(express.urlencoded({extended: true})); //jab bhi frontend ya client side se hamara form submit hota hai toh uss data ko express samjh paay uske ;ie hame ye likhna parta h
app.use(methodOverride("_method"));    


app.set("view engine","ejs");

app.set("views",path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[         //we have created this array acting as data because we dont have database now
    {
        id: uuidv4(),  //UUID FXN
        username:  "apna college",
        content:  "i love coding !"

    },
    {
        id:uuidv4(),  //uuid fxn
        username:  "shivam kumar",
        content:  "hardwork is vital for success"

    },
    {
        id:uuidv4(),   //uuid fxn
        username:  "abcd",
        content:  "i am ready for the internship!"

    },
];

//TOPIC:-- IMPLEMENT :GET/Posts

app.get("/posts",(req,res)=>{    //hame jaise hi /posts pe request bheji index.ejs wala page form aa gya that is view all posts
    res.render("index.ejs",{posts});
});                        //index.ejs me (<a href="http://localhost:8080/posts/new">Create new post</a>) ye likha so that same page pe new post ka option aay


//TOPIC:--- Implement :POST/posts jisme 2routes hain:- GET('/posts/new') and POST (/posts)


app.get("/posts/new",(req,res)=>{     //jaise hi hamne /post/new request bheji waise hi aaya hamara form
    res.render("new.ejs");                  //new.ejs banayenge new form ko render krne ke liye views me
})

app.post("/posts",(req,res)=>{     //jaise hi new post aaye uske baad /post pe aa jaay means above form submit hua then ham yahan aa gye
    let {username,content}=req.body;    //new form ka data hamare paas aa gya 

    let id=uuidv4(); //NEW POST JAISE HI CREATE HO USKO UNIQUE ID MIL JAAY

    posts.push({id,username,content});     //then  hamne new post create kr liya  

    res.redirect("/posts");   //now ham chahte h ki saare post display ho //ye redirect krega line 31 ke post pe
})


app.get("/posts/:id",(req,res)=>{
    let {id} =req.params;
    console.log(id);
    let post =posts.find((p)=> id===p.id);  //ye post ko find krne ke liye 
    console.log(posts);
    res.render("show.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{    //PATCH REQUEST ACCEPT KRNE KE LIYE;
    let {id}=req.params;
    let newContent=req.body.content;  //jaise hi patch request bhejenge waise hi body print hoke aayegi

    let post =posts.find((p)=> id===p.id);  //update krne ke liye pehle ham post ko find krenge through this
    post.content=newContent; // usse reset kr denge to new content
    console.log(post);
    res.redirect("/posts");
})


app.get("/posts/:id/edit",(req,res)=>{
    let{id}=req.params;
    let post =posts.find((p)=> id===p.id);
    res.render("edit.ejs",{post});

})

app.delete("/posts/:id",(req,res)=>{    //process-- jaise hi hamne delete button pe click kiya form ne dlt req bheji hamari delete api (/posts/:id) ko,iss api ne array se element ko filter kr diya mtlb baaki saare post ko nikal diya aur uss waale post ko dlt kr diya aur abb jab redirect kr rhe hain /posts then new arr print hoke aa rha h
    let{id}=req.params;
    posts =posts.filter((p)=> id !==p.id);  //filter ka use kiya h
    res.redirect("/posts");
})

app.listen(port, ()=>{
    console.log("app is listening to port:8080 ");
})