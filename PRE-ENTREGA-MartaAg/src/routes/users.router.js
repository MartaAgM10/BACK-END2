import { Router } from "express";
import { UserModel } from "../models/User.js";

const router = Router();

// GET ALL
router.get("/", async (req, res) => {
  const users = await UserModel.find();
  res.send(users);
});

// GET BY ID
router.get("/:uid", async (req, res) => {
  const user = await UserModel.findById(req.params.uid);
  res.send(user);
});

// UPDATE
router.put("/:uid", async (req, res) => {
  await UserModel.findByIdAndUpdate(req.params.uid, req.body);
  res.send({ status: "updated" });
});

// DELETE
router.delete("/:uid", async (req, res) => {
  await UserModel.findByIdAndDelete(req.params.uid);
  res.send({ status: "deleted" });
});

export default router;
