import { LuNotepadText } from "react-icons/lu";
import { IoIosCheckboxOutline } from "react-icons/io";
import { MdModeEditOutline } from "react-icons/md";
import { MdOutlineDelete } from "react-icons/md";
import { FaMoon, FaSun } from "react-icons/fa";
import { useState } from "react";

export const Todolist = () => {
  const [inputvalue, setInputvalue] = useState("");
  const [editId, setEditId] = useState(null);

  const [toggle, setToggle] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 5;
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = todos.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(todos.length / todosPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const addTask = () => {
    if (!inputvalue.trim()) return;

    if (editId !== null) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, name: inputvalue } : todo
      );
      setTodos(updatedTodos);
      setEditId(null);
    } else {
      const inputdata = { id: Date.now(), name: inputvalue };
      setTodos([...todos, inputdata]);
    }

    setInputvalue("");
  };

  const clearTodos = () => {
    setTodos([]);
    setCurrentPage(1);
  };

  localStorage.setItem("todos", JSON.stringify(todos));

  const handleInputChange = (e) => {
    setInputvalue(e.target.value);
  };

  const toggleTheme = () => {
    const newTheme = !toggle;
    setToggle(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const deleteTodo = (index) => {
    const globalIndex = indexOfFirstTodo + index;
    const updatedTodos = todos.filter((_, i) => i !== globalIndex);

    // Check if current page becomes empty after deletion
    const remainingItemsOnPage = updatedTodos.slice(indexOfFirstTodo, indexOfLastTodo);
    if (remainingItemsOnPage.length === 0 && currentPage > 1) {
      setCurrentPage(currentPage - 1); // Go to previous page
    }

    setTodos(updatedTodos);
  };

  const editTodo = (id) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (todoToEdit) {
      setInputvalue(todoToEdit.name);
      setEditId(id);
    }
  };

  const todocompleted = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 bg-gray-200 dark:bg-gray-800 p-2 rounded-full"
      >
        {toggle ? (
          <FaSun className="text-yellow-400 text-xl" />
        ) : (
          <FaMoon className="text-gray-700 text-xl" />
        )}
      </button>

      <div
        className={`${
          toggle ? "bg-gray-900 text-white" : "bg-white text-black"
        } min-h-screen flex items-center flex-col gap-4 transition-all duration-300`}
      >
        <h1 className="text-3xl font-bold mt-8">Todo Input</h1>
        <div
          className={`${
            toggle
              ? "border border-white text-white"
              : "bg-white border-black border text-black"
          } 
        border border-black p-[25px] flex items-center justify-between flex-col gap-7`}
        >
          <div className="flex items-center">
            <div className=" bg-[#16a3b7] w-[41px] relative left-[17px] h-[42px] flex items-center justify-center ">
              <img src="notepad.png" alt="" className="w-[25px] h-[25px]" />
            </div>
            <input
              type="text"
              className={`${
                toggle
                  ? "border border-white text-white"
                  : "bg-white border-black border text-black"
              } border border-black outline-none  p-2 ml-4 w-[650px]`}
              placeholder="Enter your todo here..."
              value={inputvalue}
              onChange={handleInputChange}
            />
          </div>
          <button
            onClick={addTask}
            className="bg-[#16a3b7] text-white font-bold w-[580px] h-[41px]"
          >
            {editId !== null ? "Update Task" : "Add New Task"}
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between flex-col">
          <h1 className="text-3xl font-bold">Todo List</h1>
          {todos.length === 0 ? (
            <h1 className="text-red-500 mt-4 font-bold">No todo is present</h1>
          ) : (
            currentTodos.map((todo, index) => {
              return (
                <div
                  key={index}
                  className="mt-6 relative flex items-center justify-center flex-col gap-4"
                >
                  <div
                    className={`${
                      toggle
                        ? "border border-white text-white"
                        : "bg-white border-black border text-black"
                    }
                  border border-black w-[700px] h-[45px] p-2 flex items-center pl-6`}
                  >
                    <span
                      className={`text-[20px] ${
                        todo.completed ? "line-through text-gray-600" : ""
                      }`}
                    >
                      {todo.name}
                    </span>
                    <div className=" flex gap-4 absolute right-[20px] top-[10px]">
                      <IoIosCheckboxOutline
                        onClick={() => todocompleted(todo.id)}
                        style={{ color: "green", fontSize: "24px", cursor: "pointer" }}
                      />
                      <MdModeEditOutline
                        onClick={() => editTodo(todo.id)}
                        style={{ color: "blue", fontSize: "24px", cursor: "pointer" }}
                      />
                      <MdOutlineDelete
                        onClick={() => deleteTodo(index)}
                        style={{ color: "Red", fontSize: "24px", cursor: "pointer" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {todos.length > todosPerPage && (
          <div className="flex gap-6 mt-6">
            <button
              onClick={prevPage}
              className="bg-[#16a3b7] text-white px-4 py-2 rounded disabled:opacity-50"
              disabled={currentPage === 1}
            >
              Prev
            </button>
            <span className="text-xl font-semibold">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={nextPage}
              className="bg-[#16a3b7] text-white px-4 py-2 rounded disabled:opacity-50"
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}

        <div
          onClick={clearTodos}
          className="bg-[#16a3b7] text-white font-bold w-[600px] h-[41px] flex items-center justify-center mt-10 mb-10 cursor-pointer"
        >
          Clear All
        </div>
      </div>
    </>
  );
};
