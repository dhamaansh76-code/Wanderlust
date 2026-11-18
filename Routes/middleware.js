const { reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressErrors");
const Review = require("../models/Reviews.js");
// const Listing = require("../models/listing.js");


module.exports.isLoggedIn = (req,res,next) => {
  if(!req.isAuthenticated()){
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged to create new list");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req,res,next) => {
  if(req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};


const Listing = require("../models/listing.js");

module.exports.isOwner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id);

        if (!listing) {
            req.flash("error", "Listing does not exist!");
            return res.redirect("/listings");
        }

        if (!listing.owner || !listing.owner.equals(req.user._id)) {
            req.flash("error", "You are not the owner of the this listing!");
            return res.redirect(`/listings/${id}`);
        }

        next();
    } catch (err) {
        next(err);
    }
};

module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.isReviewauthor = async (req, res, next) => {
    try {
        const { id, reviewID } = req.params;
        const review = await Review.findById(reviewID);

        if (!review) {
            req.flash("error", "Review does not exist!");
            return res.redirect("/listings");
        }

        if (!review.author || !review.author.equals(req.user._id)) {
            req.flash("error", "You are not the author of the this review!");
            return res.redirect(`/listings/${id}`);
        }

        next();
    } catch (err) {
        next(err);
    }
};
