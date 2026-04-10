import ProjectRepositroy from "./project.repository.js";
import catchAsync from "../../utils/catchAsync.js";
import AppError from "../../utils/appError.js";

export default class ProjectController {
  constructor() {
    this.projectRepo = new ProjectRepositroy();
  }

  addProject = catchAsync(async (req, res, next) => {
    let projectDetail = req.body;
    let result = await this.projectRepo.createProject(projectDetail);

    if (!result) res.status(400).json({ success: false, message: "Something went wrong" });

    res.status(200).json({
      success: true,
      message: "project created successfully",
      project: result,
    });
  });

  updateProjectStatus = catchAsync(async(req, res, next)=>{
    let {projectId, status} = req.body;

    let result = this.projectRepo.updateProjectStatus({projectId, status});
    
  })
}
