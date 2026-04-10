import projectModel from "./project.schema.js";

export default class ProjectRepositroy {
  async createProject(projectDetails) {
    let project = new projectModel(projectDetails);
    await project.save();
    return project;
  }

  async updateProjectStatus(projectDeatils) {
    let project = await projectModel.findByIdAndUpdate(
      projectDeatils.projectId,
      { $set: { status: projectDeatils.status } },
    );
    return project;
  }

  async deleteProject(projectId) {
    let project = await projectModel.findByIdAndDelete(projectId);
    return "project deleted successfully";
  }

  async getAllProjects(userId) {
    let projects = await projectModel.find({ createdBy: userId });
    return projects;
  }

  async getProject(projectId) {
    let project = await projectModel.findById(projectId);
    return project;
  }
}
