
// =====================================
// STUDYBUDDY - JAVASCRIPT & JQUERY
// =====================================

// Store tasks
let tasks = [];

// =====================================
// JAVASCRIPT FUNCTIONS
// =====================================

// Function with a parameter
function showError(message) {
    const error = document.getElementById("formError");
    error.textContent = message;
    error.classList.remove("d-none");
}

// Function with a return value
function getCompletedCount() {
    return tasks.filter(task => task.completed).length;
}

// Function to update task statistics
function updateStatistics() {
    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent = getCompletedCount();
    document.getElementById("pendingTasks").textContent =
        tasks.length - getCompletedCount();
}

// Function to safely display user text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Function to display tasks
function displayTasks() {
    const taskList = $("#taskList");

    taskList.empty();

    if (tasks.length === 0) {
        taskList.append(
            '<p class="text-center empty-message">No tasks added yet.</p>'
        );
    }

    tasks.forEach(task => {
        const taskHTML = `
            <div class="task-item card mb-3"
                 data-id="${task.id}">

                <div class="card-body d-flex justify-content-between align-items-center flex-wrap gap-2">

                    <div>
                        <h5 class="${task.completed ? "text-decoration-line-through" : ""}">
                            ${escapeHTML(task.name)}
                        </h5>

                        <span class="badge bg-secondary">
                            ${escapeHTML(task.category)}
                        </span>
                    </div>

                    <div class="task-actions">
                        <button class="btn btn-success btn-sm complete-btn">
                            ${task.completed ? "Undo" : "Complete"}
                        </button>

                        <button class="btn btn-danger btn-sm delete-btn">
                            Delete
                        </button>
                    </div>

                </div>
            </div>
        `;

        // jQuery append method
        taskList.append(taskHTML);
    });

    updateStatistics();
    filterTasks();
}

// Function to add a task
function addTask(taskName, category) {
    tasks.push({
        id: Date.now(),
        name: taskName,
        category: category,
        completed: false
    });

    displayTasks();
}

// Function to search tasks
function filterTasks() {
    const searchValue = $("#searchTask").val().toLowerCase();

    $(".task-item").each(function () {
        const taskName = $(this).find("h5").text().toLowerCase();

        if (taskName.includes(searchValue)) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
}


// =====================================
// JQUERY DOCUMENT READY
// =====================================

$(document).ready(function () {

    // Tag selector
    $("footer").attr("title", "StudyBuddy Footer");

    // ID selector
    $("#searchTask").attr("aria-label", "Search study tasks");

    // Class selector
    $(".section-heading").addClass("fw-bold");

    // Attribute selector
    $("[type='password']").attr("autocomplete", "new-password");

    // Set task input as required
    $("#taskInput").prop("required", true);


    // =================================
    // REGISTRATION FORM VALIDATION
    // =================================

    $("#registrationForm").on("submit", function (event) {

        event.preventDefault();

        const name = $("#studentName").val().trim();
        const email = $("#studentEmail").val().trim();
        const password = $("#studentPassword").val();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || password === "") {
            showError("Please fill in all fields.");
            return;
        }

        if (!emailPattern.test(email)) {
            showError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            showError("Password must contain at least 6 characters.");
            return;
        }

        // Hide error message
        $("#formError").addClass("d-none").text("");

        // Display registered student's information
        $("#profileName").text("Hello, " + name + "!");
        $("#profileEmail").text(email);

        // Hide registration form
        $("#registrationRow").fadeOut(400);

        // Show student profile
        $("#profileSection").fadeIn(700);

        // Show success modal
        const successModal = new bootstrap.Modal(
            document.getElementById("successModal")
        );

        successModal.show();

        // Clear registration fields
        this.reset();
    });


    // =================================
    // ADD TASK FORM
    // =================================

    $("#taskForm").on("submit", function (event) {

        event.preventDefault();

        const taskName = $("#taskInput").val().trim();
        const category = $("#taskCategory").val();

        if (taskName === "") {
            $("#taskInput").addClass("is-invalid");
            return;
        }

        $("#taskInput").removeClass("is-invalid");

        addTask(taskName, category);

        $("#taskInput").val("");
    });


    // =================================
    // COMPLETE AND DELETE TASKS
    // =================================

    $("#taskList").on("click", ".complete-btn", function () {

        const taskId = Number($(this).closest(".task-item").data("id"));

        const task = tasks.find(item => item.id === taskId);

        if (task) {
            task.completed = !task.completed;
            displayTasks();
        }

    });


    $("#taskList").on("click", ".delete-btn", function () {

        const taskItem = $(this).closest(".task-item");
        const taskId = Number(taskItem.data("id"));

        // jQuery remove method
        taskItem.remove();

        tasks = tasks.filter(task => task.id !== taskId);

        displayTasks();
    });


    // =================================
    // SEARCH TASKS
    // =================================

    $("#searchTask").on("input", function () {
        filterTasks();
    });


    // =================================
    // JQUERY SLIDE TOGGLE EFFECT
    // =================================

    $("#toggleTasks").on("click", function () {

        $("#taskList").stop(true, true).slideToggle(400);

    });


    // =================================
    // JQUERY FADE EFFECT
    // =================================

    $("#registrationForm input").on("input", function () {
        $("#formError").stop(true, true).fadeOut(200, function () {
            $(this).addClass("d-none");
        });
    });


    // Initial statistics
    updateStatistics();

});
