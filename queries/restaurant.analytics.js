const Restaurant = require("../models/Restaurant");

async function getRestaurantCountPerBorough(){
    return await Restaurant
            .aggregate(
                [
                    {
                        $group:{
                            _id: "$borough",
                            total: {$sum:1}
                        }
                    }
                ]
            )
}

module.exports = {
    getRestaurantCountPerBorough
}