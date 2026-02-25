// ================== RESTAURANT DATA ==================

var restaurants = [

    {
        name: "Paradise",
        menu: [{
                item: "Veg Biryani",
                price: 200,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Paneer Butter Masala",
                price: 250,
                image: "https://th.bing.com/th/id/OIP.7s54iIu0gGAYdreNSuaNKgHaE8?w=303&h=202&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Manchuria",
                price: 180,
                image: "https://th.bing.com/th/id/OIP.ldSORHU-QiCe9Etng4qMbwHaFM?w=206&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Dal Tadka",
                price: 150,
                image: "https://th.bing.com/th/id/OIP.2-YQgnlrkXP4oao0e3VQ1QHaFj?w=211&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Butter Naan",
                price: 40,
                image: "https://th.bing.com/th/id/OIP.DDRqkY6Ln6XwRBfxnfZ6jAHaJ1?w=208&h=277&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Mushroom Curry",
                price: 220,
                image: "https://th.bing.com/th/id/OIP.JrR4Ueysny0z32TFHTA3lwHaHH?w=200&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Fried Rice",
                price: 170,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Biryani",
                price: 300,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Mutton Biryani",
                price: 350,
                image: "https://th.bing.com/th/id/OIP.iI6Z0siXwZd_t1HJPfUjdQHaHe?w=184&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken 65",
                price: 280,
                image: "https://th.bing.com/th/id/OIP.QNgShbQeTKAOAfmo615uggHaFM?w=267&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Fish Fry",
                price: 320,
                image: "https://th.bing.com/th/id/OIP.OZEs__hp3cSMlBUsWrCKmQHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Prawns Curry",
                price: 400,
                image: "https://th.bing.com/th/id/OIP.F9pSNkEI1jJWJAXiNEjm9gHaE8?w=276&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            }
        ]
    },

    {
        name: "Bawarchi",
        menu: [{
                item: "Veg Pulao",
                price: 180,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Kaju Curry",
                price: 260,
                image: "https://th.bing.com/th/id/OIP.GL7tQINhtLv0fKDni9aXKAHaEK?w=312&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Palak Paneer",
                price: 240,
                image: "https://th.bing.com/th/id/OIP.FV4FnTbQX6zXi7xeEgvPHAHaEK?w=297&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Noodles",
                price: 150,
                image: "https://th.bing.com/th/id/OIP.DOSZWL8JlvkqRua8x9gLRwHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chilli Paneer",
                price: 200,
                image: "https://th.bing.com/th/id/OIP.DOSZWL8JlvkqRua8x9gLRwHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Biryani",
                price: 190,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Biryani",
                price: 280,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Mutton Curry",
                price: 340,
                image: "https://th.bing.com/th/id/OIP.occg_F34lY-U35Ywbgs-uQHaE7?w=267&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Tikka",
                price: 300,
                image: "https://th.bing.com/th/id/OIP.occg_F34lY-U35Ywbgs-uQHaE7?w=267&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Fish Curry",
                price: 320,
                image: "https://th.bing.com/th/id/OIP.occg_F34lY-U35Ywbgs-uQHaE7?w=267&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Egg Biryani",
                price: 200,
                image: "https://th.bing.com/th/id/OIP.I0OK89SinKW4qh3vDp0XtgHaHa?w=172&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Butter Chicken",
                price: 350,
                image: "https://th.bing.com/th/id/OIP.hcWbNbOAci5jAXs1OPrs1AHaLH?w=126&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            }
        ]
    },

    {
        name: "Shah Ghouse",
        menu: [{
                item: "Veg Biryani",
                price: 180,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Paneer Curry",
                price: 220,
                image: "https://th.bing.com/th/id/OIP.7s54iIu0gGAYdreNSuaNKgHaE8?w=303&h=202&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Dal Fry",
                price: 140,
                image: "https://th.bing.com/th/id/OIP.YU5rWoIr6WHL8Dd7bq0QBAHaHa?w=146&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Fried Rice",
                price: 160,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Biryani",
                price: 290,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Special Mutton Biryani",
                price: 360,
                image: "https://paattiskitchen.com/wp-content/uploads/2023/03/kmc_20230323_230743.jpg"
            },
            {
                item: "Chicken 65",
                price: 270,
                image: "https://i.pinimg.com/originals/a2/5f/d7/a25fd7a66d3f103a89f5bf1f641c0427.jpg"
            },
            {
                item: "Mutton Korma",
                price: 380,
                image: "https://recipes.timesofindia.com/thumb/52554168.cms?imgsize=572669&width=800&height=800"
            },
            {
                item: "Fish Masala",
                price: 310,
                image: "https://2.bp.blogspot.com/-BPAF-E__Wls/WDwVmIkhx_I/AAAAAAAALGU/MlaczoJ5wekELW-pYT5sfi-PBTAnqj57wCLcB/s1600/fish-butter-masala3.jpg"
            },
            {
                item: "Egg Curry",
                price: 190,
                image: "https://www.spicebangla.com/wp-content/uploads/2024/08/Egg-Masala-Curry.webp"
            },
            {
                item: "Butter Naan",
                price: 40,
                image: "https://th.bing.com/th/id/OIP.DDRqkY6Ln6XwRBfxnfZ6jAHaJ1?w=208&h=277&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            }
        ]
    },

    {
        name: "Pista House",
        menu: [{
                item: "Veg Biryani",
                price: 190,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Paneer Tikka",
                price: 250,
                image: "https://th.bing.com/th/id/OIP.L16gKeFwWD9hszNsLnH5qQHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Manchuria",
                price: 170,
                image: "https://th.bing.com/th/id/OIP.QNgShbQeTKAOAfmo615uggHaFM?w=267&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Noodles",
                price: 160,
                image: "https://th.bing.com/th/id/OIP.DOSZWL8JlvkqRua8x9gLRwHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Biryani",
                price: 310,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Mutton Biryani",
                price: 370,
                image: "https://www.licious.in/blog/wp-content/uploads/2022/11/Shutterstock_639330364-750x750.jpg"
            },
            {
                item: "Chicken Lollipop",
                price: 300,
                image: "https://i.pinimg.com/originals/78/ea/e6/78eae6da35409b9ca984ec68b4e4e7bd.jpg"
            },
            {
                item: "Fish Fry",
                price: 330,
                image: "https://th.bing.com/th/id/OIP.OZEs__hp3cSMlBUsWrCKmQHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Prawns Biryani",
                price: 420,
                image: "https://www.kannammacooks.com/wp-content/uploads/prawn-biryani-eral-biriyani-recipe-1.jpg"
            },
            {
                item: "Butter Chicken",
                price: 360,
                image: "https://th.bing.com/th/id/OIP.hcWbNbOAci5jAXs1OPrs1AHaLH?w=126&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Tandoori Roti",
                price: 35,
                image: "https://1.bp.blogspot.com/-Dj3xOqdxuwk/X9vJuukp2zI/AAAAAAAARZ0/Zw2J2_R_0iIIsJ_xY9Ab-V8J8NhemJmAQCLcBGAsYHQ/s2000/IMG_20201214_215133_compress75.jpg"
            }
        ]
    },

    {
        name: "Barbeque Nation",
        menu: [{
                item: "Veg BBQ Platter",
                price: 400,
                image: "https://www.lifeisbutadish.com/wp-content/uploads/2020/06/LIBAD-Grilled-Vegetable-Platter-2-scaled.jpg"
            },
            {
                item: "Paneer Tikka",
                price: 350,
                image: "https://th.bing.com/th/id/OIP.L16gKeFwWD9hszNsLnH5qQHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Seekh Kebab",
                price: 300,
                image: "https://th.bing.com/th/id/OIP.UZtqH94oHotSty2bA1f8IAHaEK?w=280&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken BBQ",
                price: 500,
                image: "https://static01.nyt.com/images/2020/09/06/dining/15JPGRILL1/15JPGRILL1-mobileMasterAt3x-v2.jpg"
            },
            {
                item: "Mutton Seekh",
                price: 550,
                image: "http://recipes.timesofindia.com/photo/58360750.cms"
            },
            {
                item: "Fish Tikka",
                price: 480,
                image: "https://th.bing.com/th/id/OIP.UZtqH94oHotSty2bA1f8IAHaEK?w=280&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Prawns Grill",
                price: 600,
                image: "https://www.onmanorama.com/content/dam/mm/en/food/recipe/images/2023/5/25/butterfly-prawns.jpg.transform/845x440/image.jpg"
            },
            {
                item: "Chicken Wings",
                price: 420,
                image: "https://www.eatwell101.com/wp-content/uploads/2023/08/crispy-baked-chicken-wings.jpg"
            },
            {
                item: "Veg Biryani",
                price: 250,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Chicken Biryani",
                price: 350,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            }
        ]
    },

    {
        name: "Mehfil",
        menu: [{
                item: "Veg Biryani",
                price: 180,
                image: "https://th.bing.com/th/id/OIP.Vjw4yJSpw3yeD_2RhCLZpgHaEK?w=323&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Paneer Masala",
                price: 230,
                image: "https://th.bing.com/th/id/OIP.7s54iIu0gGAYdreNSuaNKgHaE8?w=303&h=202&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Dal Tadka",
                price: 140,
                image: "https://th.bing.com/th/id/OIP.Fd03nm5ec7KRVhP0g41FbwHaF8?w=241&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Veg Noodles",
                price: 150,
                image: "https://i2.wp.com/kalimirchbysmita.com/wp-content/uploads/2016/05/Veg-Hakka-Noodles-02.jpg?resize=1024%2C685"
            },
            {
                item: "Chicken Biryani",
                price: 290,
                image: "https://th.bing.com/th/id/OIP.y_HCjtqyw1GEwAnLo7S_9QAAAA?w=297&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            },
            {
                item: "Mutton Biryani",
                price: 340,
                image: "https://anantha.in/wp-content/uploads/2020/03/Mutton-Biryani-Img.jpg"
            },
            {
                item: "Chicken 65",
                price: 260,
                image: "https://1.bp.blogspot.com/-t1eBdYg5GRc/Xk1nQ5fEfSI/AAAAAAAAAEA/JVQETGhPzNYL_vFsf-S6KDTw-IcHGF42gCLcBGAsYHQ/s1600/chicken-65.jpg"
            },
            {
                item: "Fish Fry",
                price: 310,
                image: "https://i.pinimg.com/originals/52/dc/fe/52dcfe0613322e4d45cd46aac779e296.jpg"
            },
            {
                item: "Egg Curry",
                price: 200,
                image: "https://tse4.mm.bing.net/th/id/OIP.2nMDNL-epjyA_aypL7XAcQHaEK?pid=Api&P=0&h=180"
            },
            {
                item: "Butter Naan",
                price: 40,
                image: "https://th.bing.com/th/id/OIP.DDRqkY6Ln6XwRBfxnfZ6jAHaJ1?w=208&h=277&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            }
        ]
    }

]; // ✅ ARRAY CLOSED CORRECTLY


// ================== CART & LOGIC ==================

var cart = [];
var currentRestaurant = "";

// Load Restaurants
var restaurantDiv = document.getElementById("restaurantList");

for (var i = 0; i < restaurants.length; i++) {
    restaurantDiv.innerHTML +=
        "<div class='card'>" +
        "<h3>" + restaurants[i].name + "</h3>" +
        "<button onclick='showMenu(" + i + ")'>View Menu</button>" +
        "</div>";
}

// Show Menu
function showMenu(index) {
    currentRestaurant = restaurants[index].name;
    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("menuPage").classList.remove("hidden");
    document.getElementById("restaurantTitle").innerText = currentRestaurant;

    var menuDiv = document.getElementById("menuItems");
    menuDiv.innerHTML = "";

    for (var i = 0; i < restaurants[index].menu.length; i++) {
        var food = restaurants[index].menu[i];

        menuDiv.innerHTML +=
            "<div class='menu-card'>" +
            "<img src='" + food.image + "' class='food-img'>" +
            "<h4>" + food.item + "</h4>" +
            "<p>Price: ₹" + food.price + "</p>" +
            "<button onclick='addToCart(\"" + food.item + "\"," + food.price + ")'>Add</button>" +
            "</div>";
    }
}

// Add to Cart
function addToCart(item, price) {
    cart.push({
        restaurant: currentRestaurant,
        item: item,
        price: price
    });
    document.getElementById("cartCount").innerText = cart.length;
}

// Show Cart
function showCart() {
    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("menuPage").classList.add("hidden");
    document.getElementById("cartPage").classList.remove("hidden");

    var cartDiv = document.getElementById("cartItems");
    cartDiv.innerHTML = "";

    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        cartDiv.innerHTML += cart[i].restaurant + " - " + cart[i].item + " - ₹" + cart[i].price + "<br>";
        total += cart[i].price;
    }

    var gst = total * 0.05;
    var discount = 0;

    if (total > 1000) {
        discount = total * 0.1;
    }

    var finalAmount = total + gst - discount;

    document.getElementById("billDetails").innerHTML =
        "Total: ₹" + total +
        "<br>GST (5%): ₹" + gst +
        "<br>Discount: ₹" + discount +
        "<br><b>Final Amount: ₹" + finalAmount + "</b>";
}

// Form Submit
document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var mobile = document.getElementById("mobileNumber").value;

    if (mobile.length !== 10) {
        alert("Enter valid 10 digit mobile number");
        return;
    }

    alert("Order placed successfully!\nBill sent for " + mobile);

    cart = [];
    document.getElementById("cartCount").innerText = 0;
    document.getElementById("cartItems").innerHTML = "";
    document.getElementById("billDetails").innerHTML = "";
    document.getElementById("mobileNumber").value = "";

    showHome();
});

// Navigation
function showHome() {
    document.getElementById("homePage").classList.remove("hidden");
    document.getElementById("menuPage").classList.add("hidden");
    document.getElementById("cartPage").classList.add("hidden");
}