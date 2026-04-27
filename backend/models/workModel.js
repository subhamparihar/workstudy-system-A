import { countJobs, getAllJobs } from "./jobModel.js";
import { countApplications } from "./applicationModel.js";
import { countUsers } from "./userModel.js";

export const getDashboardData = (callback) => {
  countJobs((err1, jobsResult) => {
    if (err1) return callback(err1);

    countApplications((err2, applicationsResult) => {
      if (err2) return callback(err2);

      countUsers((err3, usersResult) => {
        if (err3) return callback(err3);

        getAllJobs((err4, jobsRows) => {
          if (err4) return callback(err4);

          callback(null, {
            counts: {
              jobs: jobsResult[0].total,
              applications: applicationsResult[0].total,
              users: usersResult[0].total,
            },
            featuredJobs: jobsRows.slice(0, 6),
          });
        });
      });
    });
  });
};
