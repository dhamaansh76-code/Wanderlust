const Joi = require("joi");
const joi = require("joi");


module.exports.listingschema = joi.object({
  listing : joi.object({
    title : joi.string().required(),
    description :joi.string().required(),
    country :joi.string().required(),
    location :joi.string().required(),
    price :joi.number().required().min(0),
   image: Joi.alternatives().try(
      Joi.object({
        filename: Joi.string().allow("", null),
        url: Joi.string().allow("", null)
      }),
      Joi.string().allow("", null)
    ).allow(null).optional()
  }).required()
});
  

module.exports.reviewSchema = Joi.object({
  review: joi.object({
   rating: joi.number().required().min(1).max(5),
   comment: joi.string().required()
  }).required()
});