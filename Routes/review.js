const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressErrors");
 const { reviewSchema } = require("../schema.js");
const Review = require("../models/Reviews.js");
const Listing = require("../models/listing.js");
const { validateReview,isLoggedIn,isReviewauthor } = require("./middleware.js");
const reviewcontroller = require("../controller/reviews.js");



// reviews
// post route
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewcontroller.createReview));



//DELETE ROUTE
router.delete("/:reviewID",isLoggedIn,isReviewauthor, wrapAsync(reviewcontroller.deleteReview));

module.exports = router;