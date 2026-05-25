import React from "react";
import AddTask from "./components/AddTask";
import TodoList from "./components/TodoList";
import { getAllTodos } from "@/api";
export default async function Home() {
  const tasks=await getAllTodos();
  console.log(tasks);
  return (
    <main className="w-full flex justify-center">
      <div className="w-full max-w-md text-center my-5 flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Todo List App</h1>
        <AddTask />
        <TodoList tasks={tasks}/>
      </div>
      
    </main>
  );
}
