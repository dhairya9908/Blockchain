const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TodoList", function () {
  let todoList;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const TodoList = await ethers.getContractFactory("TodoList");
    todoList = await TodoList.deploy();
    await todoList.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      expect(await todoList.getAddress()).to.be.properAddress;
    });

    it("Should have zero tasks initially", async function () {
      expect(await todoList.getTaskCount()).to.equal(0);
    });
  });

  describe("Creating Tasks", function () {
    it("Should create a task", async function () {
      await expect(todoList.createTask("Test task"))
        .to.emit(todoList, "TaskCreated")
        .withArgs(owner.address, 0, "Test task", (value) => value > 0);

      expect(await todoList.getTaskCount()).to.equal(1);
    });

    it("Should reject empty task content", async function () {
      await expect(todoList.createTask("")).to.be.revertedWith(
        "Task content cannot be empty"
      );
    });

    it("Should create multiple tasks", async function () {
      await todoList.createTask("Task 1");
      await todoList.createTask("Task 2");
      await todoList.createTask("Task 3");

      expect(await todoList.getTaskCount()).to.equal(3);
    });

    it("Should store tasks separately for different users", async function () {
      await todoList.connect(owner).createTask("Owner task");
      await todoList.connect(addr1).createTask("Addr1 task");

      expect(await todoList.connect(owner).getTaskCount()).to.equal(1);
      expect(await todoList.connect(addr1).getTaskCount()).to.equal(1);
    });
  });

  describe("Updating Tasks", function () {
    beforeEach(async function () {
      await todoList.createTask("Original task");
    });

    it("Should update task content", async function () {
      await expect(todoList.updateTask(0, "Updated task"))
        .to.emit(todoList, "TaskUpdated")
        .withArgs(owner.address, 0, "Updated task", false, (value) => value > 0);

      const task = await todoList.getTask(0);
      expect(task.content).to.equal("Updated task");
    });

    it("Should reject empty content when updating", async function () {
      await expect(todoList.updateTask(0, "")).to.be.revertedWith(
        "Task content cannot be empty"
      );
    });

    it("Should reject updating non-existent task", async function () {
      await expect(todoList.updateTask(999, "Task")).to.be.revertedWith(
        "Task does not exist"
      );
    });
  });

  describe("Toggling Tasks", function () {
    beforeEach(async function () {
      await todoList.createTask("Test task");
    });

    it("Should toggle task completion", async function () {
      let task = await todoList.getTask(0);
      expect(task.completed).to.be.false;

      await expect(todoList.toggleTask(0))
        .to.emit(todoList, "TaskCompleted")
        .to.emit(todoList, "TaskUpdated");

      task = await todoList.getTask(0);
      expect(task.completed).to.be.true;

      await todoList.toggleTask(0);
      task = await todoList.getTask(0);
      expect(task.completed).to.be.false;
    });

    it("Should reject toggling non-existent task", async function () {
      await expect(todoList.toggleTask(999)).to.be.revertedWith(
        "Task does not exist"
      );
    });
  });

  describe("Deleting Tasks", function () {
    beforeEach(async function () {
      await todoList.createTask("Task 1");
      await todoList.createTask("Task 2");
      await todoList.createTask("Task 3");
    });

    it("Should delete a task", async function () {
      await expect(todoList.deleteTask(1))
        .to.emit(todoList, "TaskDeleted");

      expect(await todoList.getTaskCount()).to.equal(2);
    });

    it("Should delete the last task", async function () {
      await todoList.deleteTask(2);
      expect(await todoList.getTaskCount()).to.equal(2);
    });

    it("Should reject deleting non-existent task", async function () {
      await expect(todoList.deleteTask(999)).to.be.revertedWith(
        "Task does not exist"
      );
    });
  });

  describe("Getting Tasks", function () {
    beforeEach(async function () {
      await todoList.createTask("Task 1");
      await todoList.createTask("Task 2");
    });

    it("Should get all tasks", async function () {
      const tasks = await todoList.getMyTasks();
      expect(tasks.length).to.equal(2);
      expect(tasks[0].content).to.equal("Task 1");
      expect(tasks[1].content).to.equal("Task 2");
    });

    it("Should get a specific task", async function () {
      const task = await todoList.getTask(0);
      expect(task.content).to.equal("Task 1");
      expect(task.completed).to.be.false;
    });

    it("Should reject getting non-existent task", async function () {
      await expect(todoList.getTask(999)).to.be.revertedWith(
        "Task does not exist"
      );
    });
  });
});

