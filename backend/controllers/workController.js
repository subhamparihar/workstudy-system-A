import { getDashboardData } from "../models/workModel.js";

export const dashboardData = (_req, res) => {
  getDashboardData((err, data) => {
    if (err) {
      return res.status(500).json({ message: "Could not fetch dashboard data" });
    }
    res.json(data);
  });
};
