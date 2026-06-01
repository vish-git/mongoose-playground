const Restaurant = require('../models/Restaurant');

async function getAllRestaurantsUsingSelect() {
    return await Restaurant.find().select('name borough cuisine');
}

async function getAllRestaurantsByProjections() {
    return await Restaurant.find({},{name:1,borough:1,cuisine:1}).limit(5);
}

async function getSortedRestaurantsByProjections() {
    return await Restaurant
        .find({},{name:1,borough:1,cuisine:1})
        .sort({name:-1})
        .limit(5);
}

async function getAllBakeriesInBronx(){
    return await Restaurant
                .find({borough:"bronx",cuisine:"Bakery"});
}

async function getAllRestaurantsWithSpecifiedGrades(grade) {
    return await Restaurant
                .find({"grades.grade":grade})
                .limit(5);
}

async function getAllRestaurantsByScoreCriteria(){
    return await Restaurant
                .find({"grades.score" : {$gt : 20}})
                .limit(5);
}

module.exports = {
    getAllRestaurantsUsingSelect,
    getAllRestaurantsByProjections,
    getSortedRestaurantsByProjections,
    getAllBakeriesInBronx,
    getAllRestaurantsWithSpecifiedGrades,
    getAllRestaurantsByScoreCriteria
}