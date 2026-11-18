const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mapToken ? mbxGeocoding({ accessToken: mapToken }) : null;


module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

module.exports.rendernewform = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showlisting = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
  .populate({
    path:"reviews",
    populate :{ path:"author"} 
  }).populate("owner");
  if(!listing){
    req.flash("error","List you requested can not Exist ");
      return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs", { listing, mapToken: process.env.MAP_TOKEN });
};

module.exports.createlisting = async (req, res, next) => {
    let url = req.file ? (req.file.path || req.file.secure_url || req.file.url || "") : "";
    let filename = req.file ? (req.file.filename || req.file.public_id || "") : "";

    const newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id; 
    if (url) {
      newlisting.image = { url, filename };
    }

    if (geocodingClient) {
      try {
        const fullAddress = `${req.body.listing.location}, ${req.body.listing.country || ''}`.trim();
        let response = await geocodingClient.forwardGeocode({
          query: fullAddress,
          limit: 1
        }).send();
        if (response.body.features && response.body.features.length) {
          newlisting.geometry = response.body.features[0].geometry;
        }
      } catch (err) {
        console.log("Geocoding error:", err.message);
      }
    }

    await newlisting.save();
    req.flash("success", "New List Saved!");
    res.redirect("/listings");
  };

  module.exports.editlisting = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
      req.flash("error","List you requested can not Exist ");
      return res.redirect("/listings");
     }

      let originalImageUrl = listing.image.url;
      OriginalImageUrl =  originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs", { listing, OriginalImageUrl });
  };

  module.exports.updatelisting = async (req, res) => {
      const { id } = req.params;
      let listing = await Listing.findById(id);
      if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
      }

      Object.assign(listing, req.body.listing);

      if (geocodingClient && req.body.listing && req.body.listing.location) {
        try {
          const fullAddress = `${req.body.listing.location}, ${req.body.listing.country || ''}`.trim();
          let response = await geocodingClient.forwardGeocode({
            query: fullAddress,
            limit: 1
          }).send();
          if (response.body.features && response.body.features.length) {
            listing.geometry = response.body.features[0].geometry;
          }
        } catch (e) {
          console.log("Geocoding update error:", e);
        }
      }

      if (typeof req.file !== "undefined" && req.file) {
        let url = req.file.path || req.file.secure_url || req.file.url || "";
        let filename = req.file.filename || req.file.public_id || "";
        listing.image = { url, filename };
      }

      await listing.save();
      req.flash("success", "Listing Updated!");
      return res.redirect(`/listings/${id}`);
  };

  module.exports.deletelisting = async (req, res) => {
  let { id } = req.params;
  let deletingList = await Listing.findByIdAndDelete(id);
  console.log(deletingList);
  req.flash("success"," List Deleted!");
   return res.redirect("/listings");
};