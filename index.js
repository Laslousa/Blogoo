import express from "express"

const app = express();
const port = 3000

app.use(express.static("public"))
app.use(express.urlencoded({extended : true}))

app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})

const AstaContent = "Asta is a young man of short stature with an exceptionally muscular build. He has green eyes and messy, ash blond hair with bangs in front of his forehead and a single strand protruding upwards from the center of his head. He keeps his hair together with a black headband, which has the gold-colored Black Bull insignia and has a red-colored four-pointed star with three stitches on the back of it. He has numerous scars all over his body from his strenuous physical training,a large scar on his abdomen where one of Mars's Harpes pierced him,and another large scar running from his right shoulder to his left hip from Lucius Zogratis's nearly fatal attack."
const YunoContent = "Yuno is a young man of average height with messy black hair, gold eyes and he has a lean build. He is often described and seen by others as a handsome and good-looking guy with Asta nicknaming him pretty jerk and once called so by Yami Sukehiro later on in the battlefield. According to Ralph Niaflem, Yuno is the spitting image of his mother Ciel Grinberryall."

let posts = [{title:"Asta" , content:AstaContent},{title:"Yuno" , content:YunoContent}]
let favorites = [];
let INfavorites = [false,false]
let date = new Date().getFullYear(); // footer


function dateSet (datePost){

    let year = datePost.getFullYear();
    let month = String(datePost.getMonth() + 1).padStart(2, '0'); // mois commence à 0
    let day = String(datePost.getDate()).padStart(2, '0');
    let hours = String(datePost.getHours()).padStart(2, '0');
    let minutes = String(datePost.getMinutes()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day} ${hours}:${minutes}`;
    return formattedDate
}

let datePost = new Date();
let formattedDate = dateSet(datePost);
let formattedDates = [formattedDate , formattedDate];
let formattedDatesFav = [];

app.get("/",(req,res)=>{
    res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
})

app.get("/NewPost",(req,res)=>{
    res.render("NewPost.ejs",{date : date})
})

app.get("/Favorites",(req,res)=>{
    res.render("Favorites.ejs",{date : date , liste : favorites , formattedDatesFav : formattedDatesFav})
})

app.post("/NewPost",(req,res)=>{
      const title = req.body.title;
      const content = req.body.content;
      const action = req.body.action;
      const post = {title : title , content : content};
      let ok = false ; 
      for (let i=0 ; i<posts.length ; i++){
        if (JSON.stringify(posts[i])===JSON.stringify(post)){
            ok = true;   
        }
      }
      if (action==="Confirm" && ok==false){
        posts.push(post);
        INfavorites.push(false);
        let datePost = new Date();
        let formattedDate = dateSet(datePost);
        formattedDates.push(formattedDate);
        res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
      }else{
        res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
      }
})

app.post("/Action",(req,res) => {
    const T = JSON.parse(req.body.tab)
    const index = T[0];
    const action = T[1];
    let indexFavSupp;
   
    for (let element of favorites){
            if (JSON.stringify(element) === JSON.stringify(posts[index])){
                indexFavSupp = favorites.indexOf(element) ;
            }
     }
   
    if (action === "Edit"){
        res.render("Edit.ejs",{liste : posts , index : index , date : date});
    }else if (action === "Delete") {
        favorites.splice(indexFavSupp,1)
        formattedDatesFav.splice(indexFavSupp,1)
        posts.splice(index,1);
        INfavorites.splice(index,1);
        formattedDates.splice(index,1)
        res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
    }else if (action === "Favorite"){
        if (INfavorites[index]===false){
            favorites.push(posts[index]);
            formattedDatesFav.push(formattedDates[index])
            INfavorites[index] = true ; 
            /*console.log(posts);
            console.log(INfavorites)
            console.log(favorites)*/
        }else{
            //supprimer des favoris
            favorites.splice(indexFavSupp,1)
            formattedDatesFav.splice(indexFavSupp,1)
            INfavorites[index] = false
        }
    }

})

app.post("/Edit",(req,res)=>{
    if (req.body.action === "Update"){
        const title = req.body.title ; 
        const content = req.body.content ; 
        const Mpost = {title : title , content : content};
        const index = req.body.index;
        let datePost = new Date();
        let formattedDate = dateSet(datePost);
        for (let i=0 ; i<favorites.length ; i++){
            if (JSON.stringify(favorites[i]) === JSON.stringify(posts[index])){
                favorites[i] = Mpost
                formattedDatesFav[i] = formattedDate
            }
        }
        posts[index] = Mpost ;
        formattedDates[index] = formattedDate;
        res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})  
    }else{
        res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
    }
})

app.post("/Favorites",(req,res) => {
    const T = JSON.parse(req.body.tab)
    const index = T[0]; //index in favorites
    const action = T[1];
    let indexInPosts;
     for (let i=0 ; i<posts.length ; i++){
            if(JSON.stringify(posts[i])===JSON.stringify(favorites[index])){
                indexInPosts = i
            }
        }
    if (action === "Edit"){
       res.render("Edit.ejs",{liste : posts , index : indexInPosts , date : date});
    }else if (action === "Delete") {
        favorites.splice(index,1);
        posts.splice(indexInPosts,1);
        formattedDatesFav.splice(index,1)
        formattedDates.splice(indexInPosts,1)
        INfavorites.splice(indexInPosts,1);
        if(favorites.length > 0){
            res.render("Favorites.ejs",{date : date , liste : favorites , formattedDatesFav : formattedDatesFav})
        }else{
            res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
        }
    }else if (action === "UnFavorite"){
        INfavorites[indexInPosts] = false ; 
        favorites.splice(index,1);
        formattedDatesFav.splice(index,1)
        if (favorites.length > 0){
            res.render("Favorites.ejs",{date : date , liste : favorites , formattedDatesFav : formattedDatesFav})
        }else{
            res.render("index.ejs",{liste : posts , date : date , formattedDates : formattedDates , INfavorites : INfavorites})
        }
    }
        

})


















































