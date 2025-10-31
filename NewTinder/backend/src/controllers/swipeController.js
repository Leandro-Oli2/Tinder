import mongoose from "mongoose";
import Like from "../models/Like.js";
import Match from "../models/Match.js";

export const likeUser = async (req, res) => {
  const fromUser = req.user.id;
  const { toUserId } = req.body;

  try {
    await Like.create({ fromUser, toUser: toUserId });

    const reverseLike = await Like.findOne({
      fromUser: toUserId,
      toUser: fromUser,
    });

    if (reverseLike) {
      await Match.create({
        users: [
          mongoose.Types.ObjectId.createFromHexString(fromUser),
          mongoose.Types.ObjectId.createFromHexString(toUserId),
        ],
      });

      return res.json({ match: true });
    }

    res.json({ match: false });
  } catch (err) {
    console.error("Erro ao curtir:", err);
    res.status(500).json({ message: "Erro ao curtir", error: err.message });
  }
};

export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find({ users: req.user.id }).populate(
      "users",
      "name photoUrl"
    );
    res.json(matches);
  } catch (err) {
    console.error("Erro ao listar matches:", err);
    res.status(500).json({ message: "Erro ao listar matches" });
  }
};
