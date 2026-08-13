"use strict";

var http = require("http");
var config = require("./config");
var db = require("./config/database");
var UserRepository = require("./repositories/userRepository").UserRepository;
var ProjectRepository = require("./repositories/projectRepository").ProjectRepository;
var TaskRepository = require("./repositories/taskRepository").TaskRepository;
var ProjectService = require("./services/projectService").ProjectService;
var TaskService = require("./services/taskService").TaskService;
var NotificationService = require("./services/notificationService").NotificationService;
var WorkQueue = require("./performance/concurrency/workQueue").WorkQueue;
var ProjectController = require("./controllers/projectController").ProjectController;
var TaskController = require("./controllers/taskController").TaskController;
var UserController = require("./controllers/userController").UserController;
var errors = require("./middleware/errorHandler");

function dispatch(req, res, ctx) {
  var pathname;
  try {
    pathname = new URL(req.url, "http://127.0.0.1").pathname || "/";
  } catch (_err) {
    errors.sendJson(res, 400, { error: "bad url" });
    return;
  }
  if (req.method === "GET" && pathname === "/health") {
    errors.sendJson(res, 200, { status: "ok" });
    return;
  }
  if (req.method === "POST" && pathname === "/api/projects") {
    ctx.projectCtl.create(req, res, ctx.users);
    return;
  }
  if (req.method === "GET" && pathname === "/api/admin/notifications") {
    ctx.userCtl.adminNotifications(req, res, ctx.users);
    return;
  }
  routeProject(req, res, ctx, pathname.split("/"));
}

function routeProject(req, res, ctx, parts) {
  var projectId;
  if (req.method === "GET" && parts[1] === "api" && parts[2] === "projects" && parts[3] && !parts[4]) {
    ctx.projectCtl.get(req, res, ctx.users, Number(parts[3]));
    return;
  }
  if (parts[1] === "api" && parts[2] === "projects" && parts[4] === "tasks") {
    projectId = Number(parts[3]);
    if (req.method === "POST") {
      ctx.taskCtl.create(req, res, ctx.users, projectId);
      return;
    }
    if (req.method === "GET") {
      ctx.taskCtl.list(req, res, ctx.users, projectId);
      return;
    }
  }
  errors.sendJson(res, 404, { error: "not found" });
}

function createApp(options) {
  var store = db.createStore();
  var users = new UserRepository(store);
  var projects = new ProjectRepository(store);
  var tasks = new TaskRepository(store);
  var queue = new WorkQueue();
  var notifications = new NotificationService(queue);
  var ctx = {
    users: users,
    projectCtl: new ProjectController(new ProjectService(users, projects, tasks)),
    taskCtl: new TaskController(new TaskService(users, projects, tasks, notifications)),
    userCtl: new UserController(notifications)
  };

  var server = http.createServer(function (req, res) {
    dispatch(req, res, ctx);
  });

  return {
    server: server,
    store: store,
    users: users,
    port: (options && options.port) || config.port
  };
}

module.exports = { createApp: createApp };
