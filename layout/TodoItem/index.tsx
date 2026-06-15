import {StyledText} from "@/components/StyledText";
import {StyleSheet, Vibration, View} from 'react-native';
import {COLORS} from "@/constants/ui";
import {StyledButton} from "@/components/StyledButton";
import {StyledCheckbox} from "@/components/StyledCheckbox";
import {Todo} from "@/types/todo";
import {useState} from "react";
import {EditTodoModal} from "@/layout/Modals/EditTodoModal/index";
import {DeleteTodoModal} from "@/layout/Modals/DeleteTodoModal";

type TodoItemProps = Todo & {
    onCheck: (id: Todo['id']) => void,
    onDelete: (id: Todo['id']) => void,
    onUpdateTitle: (id: Todo['id'], title: Todo['title']) => void
}

const TodoItem = ({id, title, isCompleted, onUpdateTitle, onDelete, onCheck}: TodoItemProps) => {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const onPressCheck = () => {
        onCheck((id))
    }
    const onPressDelete = () => {
        setIsDeleteModalOpen(true)
    }
    const onConfirmDeleteTodo = () => {
        onDelete(id)
        Vibration.vibrate(50)
    }
    return (
        <View style={styles.container}>
            <View style={styles.checkTitleContainer}>
                <StyledCheckbox checked={isCompleted} onCheck={onPressCheck}/>
                <StyledText style={[isCompleted ? styles.lineThrough : '', styles.title]}>{title}</StyledText>
            </View>
            <View style={styles.controlsContainer}>
                <StyledButton icon="pencil" size="small" onPress={() => setIsEditModalOpen(true)}/>
                <EditTodoModal isOpen={isEditModalOpen}
                               onClose={() => setIsEditModalOpen(false)}
                               onUpdate={(title: string) => onUpdateTitle(id, title)}
                               title={title}/>
                <DeleteTodoModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)}
                                 onDelete={onConfirmDeleteTodo}/>
                <StyledButton icon={"trash"} size="small" variant="danger" onPress={onPressDelete}/>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        marginVertical: 15,
        backgroundColor: COLORS.SECONDARY_BACKGROUND,
    },
    lineThrough: {
        textDecorationLine: 'line-through',
    },
    controlsContainer: {
        flexDirection: 'row',
        gap: 5,
        flexShrink: 0,
    },
    checkTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    title: {
        flex: 1,
        flexWrap: 'wrap',
    },
});

export default TodoItem;