const express = require("express");
const router = express.Router();
const { get_user} = require("../db/models/user");


router.get("/:username", async (req, res) => {
    const username = req.params.username;
    console.log(username);
    try {
      const result = await get_user(username);
      
      res.status(200).send(result);
    } catch (error) {
      res.status(500).send(error.message);
    }
  });



module.exports = router;
  