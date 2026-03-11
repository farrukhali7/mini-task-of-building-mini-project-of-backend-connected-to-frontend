import express , {Request , Response} from "express"
import cors from "cors"

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors())

app.get("/products" , (req:Request , res:Response)=>{
    res.json([
        {id:1 , name:"T-shirt" , price:1500 , image:"https://afraz.pk/cdn/shop/files/Tealcolorroundnecktshirtformen_BuyonlineinPakistan_AFRAZ_Frontview_46753622360376.jpg?v=1768337949&width=1946"},
        {id:2 , name:"Shirt" , price:2000 , image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
        {id:3 , name:"Linen Shirt" , price:2000 , image:"https://images.unsplash.com/photo-1598032895397-b9472444bf93"},
        {id:4 , name:"Short" , price:2500 , image:"https://armapparels.com.pk/cdn/shop/files/Shorts-designe-removed3.png?v=1752177561"},
        {id:5 , name:"Baggy Pants" , price:5000 , image:"https://images.unsplash.com/photo-1582552938357-32b906df40cb"},
        {id:6 , name:"Straight Pants" , price:4000 , image:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"},
        {id:7 , name:"Polo Shirt" , price:2200 , image:"https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99"},
        {id:8 , name:"Oversized T-shirt" , price:1800 , image:"https://www.aybl.com/cdn/shop/files/AYBL_AUG_MENS_20240368.jpg?v=1726654328&width=2048"},
        {id:9 , name:"Hoodie" , price:4500 , image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFYCg29-SiRYDXF83vNPINQ-nmiTJgcfJO6w&s"},
        {id:10 , name:"Denim Jacket" , price:6000 , image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923"},
        {id:11 , name:"Cargo Pants" , price:4800 , image:"https://www.kottonfruit.com/cdn/shop/files/MANI0406_ce968b59-7477-4ceb-9af2-9cb2fc7ce1a5.jpg?v=1734159017&width=1946"},
        {id:12 , name:"Jogger Pants" , price:3500 , image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGQ7I3scjVWmkZx48h8KS_TDE5NxCsPQeYCQ&s"},
        {id:13 , name:"Sweatshirt" , price:4200 , image:"https://vibgyorclothing.com.pk/cdn/shop/files/pack_of_sweatshirt.jpg?v=1736976074"},
        {id:14 , name:"Tank Top" , price:1200 , image:"https://static.thcdn.com/images/large/original//productimg/1600/1600/14680308-9345101754643675.jpg"},
        {id:15 , name:"Denim Jeans" , price:5500 , image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"}
    ])
})

app.listen(PORT , ()=>{
    console.log(`Server is running on port = ${PORT}`);
})


