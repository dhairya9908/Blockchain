// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract TodoList {
    struct Task {
        uint256 id;
        string content;
        bool completed;
        uint256 createdAt;
        uint256 updatedAt;
    }

    mapping(address => Task[]) public userTasks;
    mapping(address => uint256) public taskCount;
    
    event TaskCreated(
        address indexed user,
        uint256 indexed taskId,
        string content,
        uint256 timestamp
    );
    
    event TaskUpdated(
        address indexed user,
        uint256 indexed taskId,
        string content,
        bool completed,
        uint256 timestamp
    );
    
    event TaskDeleted(
        address indexed user,
        uint256 indexed taskId,
        uint256 timestamp
    );
    
    event TaskCompleted(
        address indexed user,
        uint256 indexed taskId,
        uint256 timestamp
    );

    /**
     * @dev Create a new task
     * @param _content The content of the task
     */
    function createTask(string memory _content) public {
        require(bytes(_content).length > 0, "Task content cannot be empty");
        
        uint256 taskId = taskCount[msg.sender];
        userTasks[msg.sender].push(Task({
            id: taskId,
            content: _content,
            completed: false,
            createdAt: block.timestamp,
            updatedAt: block.timestamp
        }));
        
        taskCount[msg.sender]++;
        
        emit TaskCreated(msg.sender, taskId, _content, block.timestamp);
    }

    /**
     * @dev Update an existing task
     * @param _taskId The ID of the task to update
     * @param _content The new content of the task
     */
    function updateTask(uint256 _taskId, string memory _content) public {
        require(_taskId < taskCount[msg.sender], "Task does not exist");
        require(bytes(_content).length > 0, "Task content cannot be empty");
        
        Task storage task = userTasks[msg.sender][_taskId];
        task.content = _content;
        task.updatedAt = block.timestamp;
        
        emit TaskUpdated(msg.sender, _taskId, _content, task.completed, block.timestamp);
    }

    /**
     * @dev Toggle the completion status of a task
     * @param _taskId The ID of the task to toggle
     */
    function toggleTask(uint256 _taskId) public {
        require(_taskId < taskCount[msg.sender], "Task does not exist");
        
        Task storage task = userTasks[msg.sender][_taskId];
        task.completed = !task.completed;
        task.updatedAt = block.timestamp;
        
        emit TaskCompleted(msg.sender, _taskId, block.timestamp);
        emit TaskUpdated(msg.sender, _taskId, task.content, task.completed, block.timestamp);
    }

    /**
     * @dev Delete a task (marks it as deleted by moving the last task to its position)
     * @param _taskId The ID of the task to delete
     */
    function deleteTask(uint256 _taskId) public {
        require(_taskId < taskCount[msg.sender], "Task does not exist");
        
        uint256 lastIndex = userTasks[msg.sender].length - 1;
        
        // Move the last task to the position of the task to be deleted
        if (_taskId != lastIndex) {
            userTasks[msg.sender][_taskId] = userTasks[msg.sender][lastIndex];
            userTasks[msg.sender][_taskId].id = _taskId;
        }
        
        // Remove the last element
        userTasks[msg.sender].pop();
        taskCount[msg.sender]--;
        
        emit TaskDeleted(msg.sender, _taskId, block.timestamp);
    }

    /**
     * @dev Get all tasks for the caller
     * @return tasks Array of all tasks for the user
     */
    function getMyTasks() public view returns (Task[] memory) {
        return userTasks[msg.sender];
    }

    /**
     * @dev Get a specific task by ID
     * @param _taskId The ID of the task
     * @return task The task struct
     */
    function getTask(uint256 _taskId) public view returns (Task memory) {
        require(_taskId < taskCount[msg.sender], "Task does not exist");
        return userTasks[msg.sender][_taskId];
    }

    /**
     * @dev Get the total number of tasks for the caller
     * @return count The number of tasks
     */
    function getTaskCount() public view returns (uint256) {
        return taskCount[msg.sender];
    }
}

