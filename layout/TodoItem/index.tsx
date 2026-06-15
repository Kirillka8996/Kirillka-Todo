import {StyledText} from "@/components/StyledText";

type TodoItemProps = {
    title: string;
    isCompleted: boolean;
}

const TodoItem = ({title, isCompleted}: TodoItemProps) => {
    return <StyledText>{title}</StyledText>
}

export default TodoItem;