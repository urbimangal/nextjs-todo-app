"use client";
import { ITask } from "@/types/tasks";
import React, { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";
import Modal from "./Modal";
import { FormEventHandler } from "react";
import { useRouter } from "next/navigation";
import { editTodo } from "@/api";
import { deleteTodo } from "@/api";
interface TaskProps {
  task: ITask;
}
const Task: React.FC<TaskProps> = ({ task }) => {
  const router = useRouter();
  const [openModelEdit, setOpenModelEdit] = useState<boolean>(false);
  const [openModalDeleted, setOpenModalDeleted] = useState<boolean>(false);
  const [taskToEdit, setTaskToEdit] = useState<string>(task.text);
  const handleSubmitEditTodo: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    await editTodo({
      id: task.id,
      text: taskToEdit,
    });
    setOpenModelEdit(false);
    router.refresh();
  };
  const handleDeleteTask=async(id:string)=>{
    await deleteTodo(id);
    setOpenModalDeleted(false);
    router.refresh();
  }
  return (
    <tr key={task.id}>
      <td className="w-full">{task.text}</td>
      <td className="flex gap-5">
        <FaRegEdit
          onClick={() => setOpenModelEdit(true)}
          cursor="pointer"
          className="text-blue-500"
          size={22}
        />
        <Modal
          modalOpen={openModelEdit}
          setModalOpen={() => setOpenModelEdit(false)}
        >
          <form onSubmit={handleSubmitEditTodo}>
            <h3 className="font-bold text-lg">Edit task</h3>

            <div className="modal-action flex flex-col gap-3">
              <input
                value={taskToEdit}
                onChange={(e) => setTaskToEdit(e.target.value)}
                type="text"
                placeholder="Type here"
                className="input input-bordered w-full"
              />

              <button type="submit" className="btn bg-black text-white">
                Submit
              </button>
            </div>
          </form>
        </Modal>
        <FaRegTrashCan
          onClick={() => setOpenModalDeleted(true)}
          cursor="pointer"
          className="text-red-500"
          size={22}
        />
        <Modal modalOpen={openModalDeleted} setModalOpen={setOpenModalDeleted}>
            <h3 className="text-lg">Are you sure, you want to delete this task?</h3>
            <div className="modal-action">
                <button onClick={()=>{handleDeleteTask(task.id)}} className="btn">Yes</button>
            </div>
      </Modal>
      </td>
    </tr>
  );
};

export default Task;
