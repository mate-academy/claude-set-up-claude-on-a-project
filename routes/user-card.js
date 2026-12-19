const express = require("express");
const store = require("../db/store");

const router = express.Router();

// "Ada Lovelace" -> "AL", "Alan" -> "A"
function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

// GET /users/:id/card — the display data for a user card, or 404 if the user doesn't exist
router.get("/:id/card", (req, res) => {
  const id = Number(req.params.id);
  const user = store.getUserById(id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    initials: getInitials(user.name),
  });
});

module.exports = router;
