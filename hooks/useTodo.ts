import {Todo} from "@/types/todo";
import {useAppDispatch, useAppSelector} from "@/store";
import {addTodo, clearTodos, removeTodo, selectTodos, toggleTodo, updateTodoTitle} from "@/store/slices/todoSlice";

const useTodo = () => {
    const todos = useAppSelector(selectTodos);
    const dispatch = useAppDispatch();

    const onAddTodo = (title: Todo["title"]) => {
        dispatch(addTodo({id: Number(new Date()), title, isCompleted: false}));
    };

    const onDeleteTodo = (id: Todo["id"]) => {
        dispatch(removeTodo(id));
    };

    const onCheckTodo = (id: Todo["id"]) => {
        dispatch(toggleTodo(id));
    };

    const onUpdateTodoTitle = (id: Todo["id"], title: Todo["title"]) => {
        dispatch(updateTodoTitle({id, title}));
    };

    const deleteAllTodos = () => {
        dispatch(clearTodos());
    };
    const completedTodos = todos.filter((todo) => todo.isCompleted);

    return {
        onAddTodo,
        onDeleteTodo,
        onCheckTodo,
        onUpdateTodoTitle,
        deleteAllTodos,
        todos,
        completedTodos,
    };
};

export default useTodo;