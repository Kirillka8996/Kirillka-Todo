import {Todo} from "@/types/todo";
import {FlatList, View} from "react-native";
import TodoItem from "@/layout/TodoItem";

type TodoListProps = {
    todos: Todo[],
    onCheckTodo: (id: Todo['id']) => void,
    onDeleteTodo: (id: Todo['id']) => void,
    onUpdateTodoTitle: (id: Todo['id'], title: Todo['title']) => void,
}

export const TodoList = ({
                             todos,
                             onCheckTodo,
                             onDeleteTodo,
                             onUpdateTodoTitle
                         }: TodoListProps) => {
    return (

        <View>
            <FlatList data={todos}
                      keyExtractor={(todo) => todo.id.toString()}
                      renderItem={({item}) => (
                          <TodoItem
                              id={item.id}
                              title={item.title}
                              isCompleted={item.isCompleted}
                              onCheck={onCheckTodo}
                              onDelete={onDeleteTodo}
                              onUpdateTitle={onUpdateTodoTitle}
                          />)
                      }

            >
            </FlatList>
        </View>
    )
};