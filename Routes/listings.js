const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressErrors");
const { listingschema } = require("../schema.js");
const Listing = require("../models/listing.js");
const  {isLoggedIn,isOwner} = require("./middleware.js");
const listingcontroller = require("../controller/listings.js");
const multer = require("multer");
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });



const validateListing = (req, res, next) => {
  let { error } = listingschema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

router
.route("/")
.get( wrapAsync(listingcontroller.index))
.post(
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingcontroller.createlisting)
);

// NEW ROUTE
router.get("/new", isLoggedIn, listingcontroller.rendernewform);

router
.route("/:id")
.get( wrapAsync(listingcontroller.showlisting))
.put( isLoggedIn,isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingcontroller.updatelisting))
.delete(isLoggedIn,isOwner, wrapAsync(listingcontroller.deletelisting));

// EDIT ROUTE
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingcontroller.editlisting));

module.exports = router;
