import {Todo} from "@/types/todo";
import {Keyboard, View} from "react-native";
import {StyledButton} from "@/components/StyledButton";
import {StyledTextInput} from "@/components/StyledTextInput";
import {StyleSheet} from 'react-native';
import {useState, useEffect} from "react";

type TodoCreatorProps = {
    onAddTodo: (title: Todo["title"]) => void;
}
export const TodoCreator = ({onAddTodo}: TodoCreatorProps) => {
    const [text, setText] = useState("");
    const [inputError, setInputError] = useState(false);

    const onPressAdd = () => {
        if (!text) {
            setInputError(true)
            return;
        }
        Keyboard.dismiss()
        onAddTodo(text);
        setText("");

    }
    useEffect(() => {
        if (inputError && text) setInputError(false);
    }, [text]);
    return (
        <View style={styles.container}>
            <StyledTextInput placeholder="Add task..." value={text} onChangeText={setText} isError={inputError}/>
            <StyledButton label="+" disabled={inputError} size="large" onPress={onPressAdd}/>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 20,
        gap: 10
    }
});

