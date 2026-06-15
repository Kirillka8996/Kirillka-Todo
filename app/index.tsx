import {COLORS} from "@/constants/ui";
import {Header} from "@/layout/Header";
import {StatusBar, StyleSheet, View} from "react-native";
import {useState} from "react";
import {Todo} from "@/types/todo";
import {TodoList} from "@/layout/TodoList";
import {TodoCreator} from "@/layout/TodoCreator";
import useTodo from "@/hooks/useTodo";
import {StyledButton} from "@/components/StyledButton";


export default function Index() {
    const {todos, onCheckTodo, onDeleteTodo, onUpdateTodoTitle, completedTodos, onAddTodo,deleteAllTodos} = useTodo()
    return (
        <View style={styles.container}>
            <StatusBar barStyle={"light-content"}></StatusBar>
            <Header deleteAllTodos={deleteAllTodos} totalTodos={todos.length} completedTodos={completedTodos.length}/>
            <TodoCreator onAddTodo={onAddTodo}/>
            <TodoList todos={todos}
                      onCheckTodo={onCheckTodo}
                      onDeleteTodo={onDeleteTodo}
                      onUpdateTodoTitle={onUpdateTodoTitle}/>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.PRIMARY_BACKGROUND
    }
})