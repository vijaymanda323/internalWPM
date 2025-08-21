const home = (req,res)=>{
    res.render('index',{title : 'Vijay 23EG107E33'})
}
const review = (req,res)=>{
    res.render('index',{title:'Vijay 23EG107E33 review'})
}
const about = (req,res)=>{
    res.render('index',{title: 'Vijay 23EG107E33 about'})
}

module.exports={home,review,about}