
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose
    .connect("mongodb://localhost:27017/food-delivery-app", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("Connected to db"))
    .catch((err) => console.log("Error connecting to db", err));

const restaurantSchema = new mongoose.Schema({
    name: String,
    image: String,
    menu: [
        {
            name: String,
            price: Number,
            image: String,
        },
    ],
    rating: Number,
});

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

// Define the PreviousOrder schema
const previousOrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true },
    dateOfOrder: { type: Date, required: true },
    amount: { type: Number, required: true },
});

const PreviousOrder = mongoose.model("PreviousOrder", previousOrderSchema);

// Seed initial data
const seedData = [ 
    {
        name: "Desi Cuisine",
        image: "https://palmbeachuk.com/wp-content/uploads/2023/01/tips-to-order-at-indian-restaurant.webp",
        menu: [
            {
                name: "Butter Chicken",
                price: 800,
                image: "https://www.marionskitchen.com/wp-content/uploads/2024/02/20240212_MK_Easiest-Butter-Chicken-From-Scratch-8.webp",
            },
            {
                name: "Paneer Tikka",
                price: 1000,
                image: "https://www.cookwithmanali.com/wp-content/uploads/2015/07/Restaurant-Style-Recipe-Paneer-Tikka.jpg",
            },
            {
                name: "Biryani",
                price: 1200,
                image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
            },
            {
                name: "Chicken Tikka Masala",
                price: 900,
                image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Tikka-Masala-min.jpg",
            },
            {
                name: "Palak Paneer",
                price: 1000,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9LEeJ0FgIecAVxyRkkcXKUnd6X1b4pSjENQ&s",
            },
            {
                name: "Chole Bhature",
                price: 600,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrKuGCURE71GjKKZgsAQNNH5asERcr34Bayw&s",
            },
            {
                name: "Dosa",
                price: 500,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB6LUswYhEpzZPjXeGJNtdUKPYeCuGz0JoBQ&s",
            },
            {
                name: "Aloo Gobi",
                price: 700,
                image: "https://www.indianveggiedelight.com/wp-content/uploads/2023/03/aloo-gobi-stovetop-2.jpg",
            },
            {
                name: "Samosa",
                price: 100,
                image: "https://static.toiimg.com/photo/61050397.cms",
            },
            {
                name: "Tandoori Chicken",
                price: 1200,
                image: "https://www.cubesnjuliennes.com/wp-content/uploads/2022/12/Tandoori-Chicken-Recipe.jpg",
            },
            {
                name: "Pani Puri",
                price: 100,
                image: "https://static.toiimg.com/thumb/61048461.cms?imgsize=1981854&width=800&height=800",
            }
            
        ],
        rating: 5,
    },
    {
        name: "Italian Delight",
        image: "https://s3-ap-southeast-1.amazonaws.com/sb-singleserver-prod-bucket/f92106ec5c9adb28450e235fbf97481b/o_1489395162.jpg",
        menu: [
            {
                name: "Pasta Alfredo",
                price: 800,
                image: "https://images.aws.nestle.recipes/resized/0a0717810b73a1672a029c29788e557b_creamy_alfredo_pasta_long_left_1080_850.jpg",
            },
            {
                name: "Margherita Pizza",
                price: 1200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzzsGVeB9YBgTNR-DEMTErI5l4HLQ1EganKQ&s",
            },
            {
                name: "Chicken Parmesan",
                price: 1600,
                image: "https://www.budgetbytes.com/wp-content/uploads/2024/04/Chicken-Parmesan-Overhead.jpg",
            },
            {
                name: "Lasagna",
                price: 1500,
                image: "https://www.spendwithpennies.com/wp-content/uploads/2022/12/1200-Easy-Homemade-Lasagna-SpendWithPennies.jpg",
            },
            {
                name: "Risotto",
                price: 1100,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtEiGfsPQb1jlzJxc6ui_83dQpds_d6Ftz-g&s",
            },
            {
                name: "Fettuccine Alfredo",
                price: 1000,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYdFbNZHEB8CVxXrcU5n6EQ400y_KXK-s5vw&s",
            },
            {
                name: "Caprese Salad",
                price: 700,
                image: "https://downshiftology.com/wp-content/uploads/2019/07/How-to-Make-Caprese-Salad-1.jpg",
            },
            {
                name: "Tiramisu",
                price: 650,
                image: "https://www.culinaryhill.com/wp-content/uploads/2021/01/Tiramisu-Culinary-Hill-1200x800-1.jpg",
            },
            {
                name: "Gnocchi",
                price: 1300,
                image: "https://www.marthastewart.com/thmb/mWupGbWWroSRDxznrOM197tmGlU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/gnocchi-with-tomato-sauce-horiz-1022_0-9df9ddb89e2d4d9e96243bdee55f4ac2.jpgitokeu1JGNKV",
            },
            {
                name: "Minestrone Soup",
                price: 600,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwjFDugdDwXvbbjpBgZ8_TnklIfWR88kOOYg&s",
            }
        ],
        rating: 4.5,
    },
    {
        name: "Seafood Paradise",
        image: "https://getfish.com.au/cdn/shop/articles/Step_3_-_Seafood_Boil_a1d45dbd-33dd-464c-a493-d6e436765e6c.png?v=1726890668",

        menu: [
            {
                name: "Grilled Salmon",
                price: 1200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDWLZKRRL9cWQv4R6k0yCby9lvjUj0I9mwXw&s",
            },
            {
                name: "Lobster Bisque",
                price: 1800,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_NXzJijZNGUxay-64zVaILTG5OayYqqJLeg&s",

            },
            {
                name: "Shrimp Scampi",
                price: 250,
                image: "https://static01.nyt.com/images/2022/06/02/dining/ShrimpScampi_thumb/ShrimpScampi_thumb-verticalTwoByThree735.jpg",

            },
            {
                name: "Fish Curry",
                price: 600,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG6q-DRuudvvDLKH8WRSEJaSRGAQYpXHLqYw&s",
            },
            {
                name: "Prawn Masala",
                price: 800,
                image: "https://www.whiskaffair.com/wp-content/uploads/2023/02/Shrimp-Masala-2-3.jpg",
            },
            {
                name: "Crab Curry",
                price: 1500,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH7iOtLYaURxBodp-mXROuIKOua-835Wsdnw&s",
            },
            {
                name: "Prawn Koliwada",
                price: 900,
                image: "https://vanitascorner.com/wp-content/uploads/2023/06/Prawns-koliwada-FB.jpg",
            },
            {
                name: "Prawn Fry",
                price: 850,
                image: "https://www.gohealthyeverafter.com/wp-content/uploads/2020/01/fried-shrimps-2.jpg",
            },
            {
                name: "Squid Masala",
                price: 950,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIQMDaJUicbB8HmkwhoYQJoiPa6QIyF0-wfw&s",
            }
            
        ],
        rating: 3.8,
    },
    {
        name: "Vegetarian Heaven",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBqYsU54pESVkzj-XOpTwmWlAx7CAijyeCpg&s",
        menu: [
            {
                name: "Paneer Butter Masala",
                price: 700,
                image: "https://madscookhouse.com/wp-content/uploads/2020/10/Paneer-Butter-Masala-Nut-Free.jpg",
            },
            {
                name: "Vegetable Biryani",
                price: 600,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6g7TRfdbqDWHxpFwi189maJ8hNHMr-fRh8Q&s",
            },
            {
                name: "Methi Malai Mattar",
                price: 650,
                image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/03/methi-matar-malai-recipe.jpg",
            },
            {
                name: "Baigan Fry",
                price: 500,
                image: "https://www.nehascookbook.com/wp-content/uploads/2022/10/Began-palita-WS.jpg",
            },
            {
                name: "Veggie Salad",
                price: 550,
                image: "https://countryrecipebook.com/wp-content/uploads/2022/02/20220218_182542.jpg",
            },
            {
                name: "Veg Thali",
                price: 300,
                image: "https://en-chatelaine.mblycdn.com/ench/resized/2022/03/900x900/thali-feature.jpg",
            },
            {
                name: "Vegetable Pakora",
                price: 250,
                image: "https://www.whiskaffair.com/wp-content/uploads/2020/07/Onion-Pakoda-2-3.jpg",
            },
            {
                name: "Baingan Bharta",
                price: 600,
                image: "https://rainbowplantlife.com/wp-content/uploads/2022/05/baingan-bharta-new-cover-photo-1-of-1.jpg",
            },
            {
                name: "Indian Curry",
                price: 400,
                image: "https://www.allrecipes.com/thmb/SLHiGIX0FCIymv5UU5QL0H97mFQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/5202541-6fc6b288d0ad46ddbded70d03b3b8cd1.jpg",
            },
            {
                name: "Malai Kofta",
                price: 750,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNrTrwNvO7ByqDLo3q7MOZdncQ070ez9i5CQ&s",
            }
            
        ],
        rating: 3,
    },
    {
        name: "SouthAppam",
        image: "https://sambarcafe.com/wp-content/uploads/2024/09/south-Indian-restaurant.png",
        menu: [
            {
                name: "Masala Dosa",
                price: 200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSj4XhJE3LJLqeFVQ65SqvLBp43p4BCRSz1w&s",
            },
            {
                name: "Sambar Rice",
                price: 250,
                image: "https://i.ytimg.com/vi/MicWiKwJJd8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBBRdke3bZhpE2_2HCoExnZ7_xAjQ",
            },
            {
                name: "Idli with Sambar and Coconut Chutney",
                price: 150,
                image: "https://img-global.cpcdn.com/recipes/3ad5b61d118fd588/400x400cq70/photo.jpg",
            },
            {
                name: "Vada",
                price: 120,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM3cReysboIn17_VF8GX12UlvaDbMgDeVUkw&s",
            },
            {
                name: "Uttapam",
                price: 220,
                image: "https://www.chefkunalkapur.com/wp-content/uploads/2021/03/Rava-Uttapam-1300x866.jpg?v=1619150769",
            },
            {
                name: "Rasam",
                price: 350,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYIU32hDiGI9XtulP6OcoWVpwUZJAeuoqTOg&s",
            },
            {
                name: "Pongal",
                price: 180,
                image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/01/pongal-ven-pongal.jpg",
            },
            {
                name: "Coconut Rice",
                price: 300,
                image: "https://www.indianveggiedelight.com/wp-content/uploads/2017/03/thumnail_coocnut_rice-min-1-e1499381691477.jpg",
            },
            {
                name: "Curd Rice",
                price: 150,
                image: "https://www.chefkunalkapur.com/wp-content/uploads/2023/05/DSC09411-1300x731.jpg?v=1684031938",
            },
            {
                name: "Kootu",
                price: 220,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCrO1g9yZLA607eh-pruMOtwWYq57rthTJoQ&s",
            }
            
        ],
        rating: 4.2,
    },
    {
        name: "Sizzling Steakhouse",
        image: "https://media.istockphoto.com/id/1454240721/photo/steak-rotisserie-at-the-steakhouse-sliced-picanha-picanha.jpg?s=612x612&w=0&k=20&c=pUNosCa3uiSJ04i2VgfB2oXL3OuqG8s1gp_Thq1XNaU=",
        menu: [
            {
                name: "Grilled Ribeye Steak",
                price: 2500,
                image: "https://www.allrecipes.com/thmb/9850DDqzC_XwsfMBPrZKG5QrkNs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/8754549-bourbon-street-rib-eye-steak-MrB-4x3-1-da62ab6d73504179a730b1fa5e1ba396.jpg",
            },
            {
                name: "Filet Mignon",
                price: 2800,
                image: "https://hips.hearstapps.com/hmg-prod/images/filet-mignon-index-66c4b19cc80ba.jpeg?crop=1.00xw:1.00xh;0,0&resize=1200:*",
            },
            {
                name: "T-Bone Steak",
                price: 2200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3OLkeQIRyoTHwgolY8Jjl-0hJ6upSZo9NcQ&s",
            },
            {
                name: "Porterhouse Steak",
                price: 3000,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcVIo6PNvZW75b5b9KMuW5XQoTwtCCGeEvcg&s",
            },
            {
                name: "New York Strip Steak",
                price: 2300,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMG_GMAE_BJVuJhf0aUBYgacPT3oV57w1baw&s",
            },
            {
                name: "Tomahawk Steak",
                price: 4500,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV23A3ff-DuARpJvNlwTAYDMVrPvcVf2MWDA&s",
            },
            {
                name: "Chuck Eye Steak",
                price: 1800,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHXqGc3HLSWmWw4FqhVL9M7jrOKlWAm_5xNw&s",
            },
            {
                name: "Flank Steak",
                price: 1600,
                image: "https://www.wellplated.com/wp-content/uploads/2023/09/Best-Grilled-Flank-Steak-Recipe.jpg",
            },
            {
                name: "Skirt Steak",
                price: 1700,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRapKiWcCXjxm-dRAp57o--pGvFuOoybWTDSw&s",
            },
            {
                name: "Beef Wellington",
                price: 3500,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc2czZlDzjIq81Zp6GcLctI0bQSOp_WhguAw&s",
            }
            
        ],
        rating: 4.7,
    },
    {
        name: "Asian Fusion",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4_tvkgvoKIW5bnNh5jvXKPURwDGYRRFU5iA&s",
        menu: [
            {
                name: "Sushi Tacos",
                price: 800,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzbwqMVzWqhf34L80i1Q4mU684UikU00pgww&s",
            },
            {
                name: "Korean BBQ Ribs",
                price: 1200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS14NDMT-I809W6WxFRqv62qz0Pxstetz7iCw&s",
            },
            {
                name: "Dim Sum Spring Rolls",
                price: 650,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDStUyjmvejjJEJF6KfYjK9GpPU1PxrjwzSQ&s",
            },
            {
                name: "Pad Thai Noodles",
                price: 900,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-8yozAbc9Gpm97m_vt6sgcJ3mpTliabYGMQ&s",
            },
            {
                name: "Spicy Tuna Poke Bowl",
                price: 1000,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxatfZJO79Tpk7uWW0xfg0VwbCv7APDImF2A&s",
            },
            {
                name: "Miso Glazed Salmon",
                price: 1300,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA9kmupHD_QFaXhEfAZiqcwIfOPI67wWzXcg&s",
            },
            {
                name: "Katsu Burger",
                price: 1100,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrklX-iIgRBz4cxdN4fzw0Y_7EhIuzeD7-Nw&s",
            },
            {
                name: "Katsu Bowl",
                price: 950,
                image: "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2021/07/26/DVSP132__chicken-katsu-bowl_s4x3.jpg.rend.hgtvcom.1280.960.suffix/1627312240887.webp",
            },
            {
                name: "Crispy Duck Spring Rolls",
                price: 800,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsA1HThGkjobJg08fO7lXwB63oWY4962LBw&s",
            },
            {
                name: "Wok-Fried Garlic Noodles",
                price: 850,
                image: "https://i.pinimg.com/736x/81/3d/00/813d0097a1885a44cae98dced89de982.jpg",
            }
            
        ],
        rating: 4.0,
    },
    {
        name: "Multi Cuisines",
        image: "https://citcochandigarh.com/wp-content/uploads/2021/04/rustles.jpg",
        menu: [
            {
                name: "Pizza Margherita",
                price: 800,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd6jONKGIT4J-tBAzmZsP0sP9PU7oVV2Oc7Q&s",
            },
            {
                name: "Vegetable Sushi Roll",
                price: 600,
                image: "https://cdn.pickuplimes.com/cache/a6/7d/a67d95e8044769cf96d551c0ad09f7f9.jpg",
            },
            {
                name: "Chicken Shawarma",
                price: 700,
                image: "https://insanelygoodrecipes.com/wp-content/uploads/2024/07/Chicken-Shawarma-3.jpg",
            },
            {
                name: "Spaghetti Carbonara",
                price: 900,
                image: "https://bellyfull.net/wp-content/uploads/2023/02/Spaghetti-Carbonara-blog-1.jpg",
            },
            {
                name: "Beef Stroganoff",
                price: 1300,
                image: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_4:3/k%2FPhoto%2FRecipes%2F2024-03-beef-stroganoff-190%2Fbeef-stroganoff-190-342_1",
            },
            {
                name: "Masala Oats",
                price: 950,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsCprVCqjGjV9D6RwBourKN-ER97dlufy9uA&s",
            },
            {
                name: "Fish and Chips",
                price: 850,
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Fish_and_chips_blackpool.jpg/1200px-Fish_and_chips_blackpool.jpg",
            },
            {
                name: "Bulgogi (Korean BBQ Beef)",
                price: 1100,
                image: "https://static01.nyt.com/images/2023/11/14/multimedia/JM-Bulgogi-qmfj/JM-Bulgogi-qmfj-square640.jpg",
            },
            {
                name: "Falafel with Hummus",
                price: 600,
                image: "https://www.myplantifulcooking.com/wp-content/uploads/2021/01/falafel-hummus-pita-pocket-sandwiches-featured.jpg",
            },
            {
                name: "Paella",
                price: 1400,
                image: "https://static01.nyt.com/images/2023/10/24/multimedia/MB-Paella-Master-Recipe-vwjm/MB-Paella-Master-Recipe-vwjm-superJumbo.jpg",
            }
            
        ],
        rating: 5,
    },
];

const seedDatabase = async () => {
    try {
        await Restaurant.deleteMany(); // Clear existing data
        await Restaurant.insertMany(seedData);
        console.log("Database seeded successfully.");
    } catch (error) {
        console.error("Error seeding the database:", error.message);
    }
};

// Seed data when the server starts
seedDatabase();

// Insert dummy data when the server starts
const insertDummyData = async () => {
    try {
        const existingOrders = await PreviousOrder.find();

        // Insert dummy data only if the database is empty
        if (existingOrders.length === 0) {
            const dummyOrders = [
                { orderId: "001", dateOfOrder: new Date(), amount: 30 },
                { orderId: "002", dateOfOrder: new Date(), amount: 45 },
                // Add more dummy orders as needed
            ];

            await PreviousOrder.insertMany(dummyOrders);
            console.log("Dummy data inserted successfully!");
        }
    } catch (error) {
        console.error("Error inserting dummy data:", error);
    }
};
insertDummyData();

app.get("/restaurants", async (req, res) => {
    try {
        // Use the 'find' method of the 'Restaurant' model to retrieve all restaurants
        const restaurants = await Restaurant.find({});

        // Send the retrieved restaurants as a JSON response
        res.json(restaurants);
    } catch (error) {
        // Handle any errors that may occur during the process and send a 500 Internal Server Error response
        res.status(500).json({ error: error.message });
    }
});

// Endpoint to retrieve previous orders
app.get("/previousOrders", async (req, res) => {
    try {
        const orders = await PreviousOrder.find();
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});
// Endpoint to save order data
app.post("/previousOrders", async (req, res) => {
    try {
        const { orderId, dateOfOrder, amount } = req.body;

        console.log(orderId, dateOfOrder, amount);

        const newOrder = new PreviousOrder({
            orderId,
            dateOfOrder: new Date(dateOfOrder),
            amount,
        });

        await newOrder.save();
        res.status(201).json({ message: "Dummy order saved successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});