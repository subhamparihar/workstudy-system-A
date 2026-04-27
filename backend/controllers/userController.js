import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById } from "../models/userModel.js";
import { hashPassword, comparePassword } from "../utils/hash.js";

const signToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    findUserByEmail(email, async (err, rows) => {
      if (err) {
        return res.status(500).json({ message: "Registration failed", error: err.message });
      }

      if (rows.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const hashedPassword = await hashPassword(password);

      createUser(
        { name, email, password: hashedPassword, role: role || "user" },
        (createErr, result) => {
          if (createErr) {
            return res.status(500).json({ message: "Registration failed", error: createErr.message });
          }

          findUserById(result.insertId, (findErr, userRows) => {
            if (findErr) {
              return res.status(500).json({ message: "Registration failed", error: findErr.message });
            }

            const user = userRows[0];
            const token = signToken(user);
            res.status(201).json({ token, user });
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

export const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    findUserByEmail(email, async (err, rows) => {
      if (err) {
        return res.status(500).json({ message: "Login failed", error: err.message });
      }

      const user = rows[0];

      if (!user || !(await comparePassword(password, user.password))) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      const token = signToken(user);

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

export const getProfile = (req, res) => {
  findUserById(req.user.id, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Could not fetch profile" });
    }
    res.json(rows[0]);
  });
};
