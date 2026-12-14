



//best

import jwt from "jsonwebtoken";
import User from "../models/userModal.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // 1) Try Authorization header: "Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // 2) Fallback: cookie named "jwt" (optional)
  if (!token && req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, token missing");
  }



  
  try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.userId).select("-password");
} catch (err) {
  res.status(401);
  throw new Error("Not authorized, token invalid");
}

if (!req.user) {
  res.status(401);
  throw new Error("User not found");
}

// Prevent unapproved accounts from accessing protected routes
if (req.user.isApproved === false) {
  res.status(403);
  throw new Error("Your account is waiting for approval.");
}

// Restrict Boss clearance to the designated owner
if (
  req.user.dept === "Boss" &&
  String(req.user._id) !== process.env.BOSS_USER_ID
) {
  res.status(403);
  throw new Error("Unauthorized Boss account.");
}

next();




  
});


export const isAdmin = asyncHandler(async (req, res, next) => {
  if (
    req.user &&
    req.user.isApproved !== false &&
    (
      req.user.isAdmin ||
      (
        req.user.dept === "Boss" &&
        String(req.user._id) === process.env.BOSS_USER_ID
      )
    )
  ) {
    return next();
  }

  res.status(403);
  throw new Error("You do not have clearance");
});




