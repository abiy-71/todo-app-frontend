import React, {useState, useEffect} from 'react'
import AddTask from './AddTask';
import TaskItem from './TaskItem';


const TaskItems = () => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");
    const [message, setMessage] = useState("");
    const [isDisabled, setIsDisabled] = useState(false);

    useEffect(() => {
        const getTasks = async () => {
          const token = localStorage.getItem("token");
          try {
            const response = await fetch("http://localhost:3000/tasks", {
              headers: {
                Authorization : `Bearer ${token}`
              }
            });

            const data = await response.json()

            setTasks(data.tasks)
          } catch (error) {
            console.log(error);
          }
        }

        getTasks();
    }, []);


    const showMessage = (text) => {
      setMessage(text);

      setTimeout(() => {
        setMessage("");
      }, 3000);
    };

    
    const addTodo = async (task) => {
      const token = localStorage.getItem("token");
      if (!task.trim()) {
        showMessage("Task can't be empty");
        return
      }

       const exists = tasks.some((item) => item.text.trim() === task.trim())
    
       if (exists) {
         showMessage("Task already exists");
         return
       }
       
        try {
            const response = await fetch('http://localhost:3000/tasks', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                 Authorization : `Bearer ${token}`
              },
              body: JSON.stringify({
                "task_text": `${task}`
              })
            })
              
            const data = await response.json();
            console.log(data);

            setTasks(prevTasks => [...prevTasks, data]);

        } catch (error) {
          console.log(error);
        }
      
       
    }
   
    const deleteTodo = async (taskIdToDelete) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:3000/tasks/${taskIdToDelete}`, {
        method: "DELETE",
        headers: {
          Authorization : `Bearer ${token}`
        }
      }
    );

    const data = await response.json();
    if(response.ok) {
      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.taskId !== taskIdToDelete),
      );
    } else {
      showMessage(data.message);
    }
  
    }
 
    const toggleComplete = async (completedTaskId) => {
      const token = localStorage.getItem("token");

      const task = tasks.find((task) => task.taskId === completedTaskId);

      if(!task) {
        return
      }

      const newCompletedStatus = !task.isCompleted;

      try {
        const response = await fetch(
          `http://localhost:3000/tasks/${completedTaskId}/complete`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },

            body: JSON.stringify({
              completed: newCompletedStatus,
            }),
          },
        );

        const data = await response.json();

        if (!response.ok) {
          showMessage(data.message);
          return;
        }

        setTasks((prevTasks) =>
          prevTasks.map((task) => {
            if (task.taskId === completedTaskId) {
              return {
                ...task,
                isCompleted: newCompletedStatus,
              };
            }

            return task;
          }),
        );
      } catch (error) {
        console.log("Request failed:", error);
        showMessage("Something went wrong.");
      }

    }

    const toggleEdit = (id) => {
      const newTasks = tasks.map((task) => {
        if (task.taskId === id) {
          return { ...task, isEditing: !task.isEditing };
        } else {
          return { ...task, isEditing: false };
        }
      });

      setTasks(newTasks);
    }

    const editTask = async (EditedText, id) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json',
          Authorization : `Bearer ${token}`
        },

        body: JSON.stringify({
          "task_text": `${EditedText}`
        })
      });

      const data = await response.json();

      const newTasks = tasks.map((task) => {
        if (task.taskId === Number(id)) {
          return { ...task, text: data.text, isEditing: false };
        } else {
          return task;
        }
      });

      setTasks(newTasks);
    }

    // filters
    let filteredTasks = [];
   if(filter === "active") {
     filteredTasks = tasks.filter((task) => task.isCompleted === false)
   } else if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.isCompleted === true);
   } else {
    filteredTasks = tasks
   }

  const clearCompleted = async () => {
    const token = localStorage.getItem("token");

    const completedTasks = tasks.filter((task) => task.isCompleted);

    try {
      await Promise.all(
        completedTasks.map((task) =>
          fetch(`http://localhost:3000/tasks/${task.taskId}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ),
      );

      setTasks((prevTasks) => prevTasks.filter((task) => !task.isCompleted));
    } catch (error) {
      console.log("Failed to clear completed tasks:", error);
      showMessage("Something went wrong.");
    }
  };

  const hasCompletedTasks = tasks.some((task) => task.isCompleted)

  const totalTasks = tasks.length;
  const activeTasks = tasks.filter(task=> !task.isCompleted).length;
  const completedTasks = tasks.filter(task=> task.isCompleted).length;
  
  return (
    <>
      <AddTask
        addTodo={addTodo}
        setFilter={setFilter}
        message={message}
        clearCompleted={clearCompleted}
        isDisabled={!hasCompletedTasks}
        totalTasks={totalTasks}
        activeTasks={activeTasks}
        completedTasks={completedTasks}
      />
      <TaskItem
        filteredTasks={filteredTasks}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        editTask={editTask}
        toggleEdit={toggleEdit}
        filter={filter}
      />
    </>
  );
}

export default TaskItems