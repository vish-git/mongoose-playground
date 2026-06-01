const mongoose = require('mongoose');
const User = require("./models/User");
const Order = require("./models/Order");
const Restaurant = require("./models/Restaurant")
const restaurantFilterQueries = require("./queries/restaurant.filter");
const restaurantAnalyticsQueries = require("./queries/restaurant.analytics")


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/resturants')

    //practice queries here

    // const user = await User.create({
    //     name: "John"
    // });

    // const order = await Order.create({
    //     amount: 1000
    // });

    const filtereDocs = await restaurantFilterQueries.getAllRestaurantsByScoreCriteria();
    const analyticsDocs = await restaurantAnalyticsQueries.getRestaurantCountPerBorough()
    console.log(analyticsDocs);


    await mongoose.disconnect();
}

main().catch(console.error)


