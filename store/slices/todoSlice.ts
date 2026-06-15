import {Todo} from "@/types/todo";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";

export interface TodoState {
    todos: Todo[];
}

const initialState: TodoState = {
    todos: [],
};

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state: TodoState, action: PayloadAction<Todo>) => {
            const todo = action.payload;
            state.todos.push(todo);
        },
        removeTodo: (state: TodoState, action: PayloadAction<number>) => {
            const id = action.payload;
            state.todos = state.todos.filter((todo) => todo.id !== id);
        },
        toggleTodo: (state: TodoState, action: PayloadAction<number>) => {
            const id = action.payload;
            state.todos = state.todos.map((todo) =>
                todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo
            );
        },
        clearTodos: (state) => {
            state.todos = []
        },
        updateTodoTitle: (
            state: TodoState,
            action: PayloadAction<{ id: number; title: string }>
        ) => {
            const {id, title} = action.payload;
            state.todos = state.todos.map((todo) =>
                todo.id === id ? {...todo, title} : todo
            );
        },
    },
});

export const {addTodo, removeTodo, toggleTodo, updateTodoTitle, clearTodos} =
    todoSlice.actions;

export const selectTodos = (state: { todo: TodoState }): TodoState["todos"] =>
    state.todo.todos;

export default todoSlice.reducer;