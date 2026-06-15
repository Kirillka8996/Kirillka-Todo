import {View} from "react-native";
import {StyleSheet} from 'react-native';
import React, {useEffect, useState} from "react";
import {COLORS} from "@/constants/ui";
import {Todo} from "@/types/todo";
import {StyledModal} from "@/components/StyledModal";
import {StyledText} from "@/components/StyledText";
import {StyledTextInput} from "@/components/StyledTextInput";
import {StyledButton} from "@/components/StyledButton";

type EditTodoModalProps = {
    isOpen: boolean
    onClose: () => void
    onUpdate: (title: string) => void
    title: Todo['title']
}
export const Index = ({isOpen, title, onClose, onUpdate}: EditTodoModalProps) => {
    const [updatedTitle, setUpdatedTitle] = useState(title);
    const [inputError, setInputError] = useState(false);

    useEffect(() => {
        if (inputError && updatedTitle != "") {
            setInputError(false)
        }
    }, [updatedTitle])
    useEffect(() => {
        setUpdatedTitle(title)
    }, [isOpen]);
    const onPressSave = () => {
        if (!updatedTitle) {
            setInputError(true);
            return;
        }
        onUpdate(updatedTitle);
        onClose()
    }
    return (
        <StyledModal isOpen={isOpen} onClose={onClose}>
            <View style={styles.modalContentContainer}>
                <StyledText variant="heading">Edit todo</StyledText>
                <View style={styles.inputContainer}>
                    <StyledTextInput isError={inputError} value={updatedTitle} onChangeText={setUpdatedTitle}
                                     placeholder="Edit todo..."></StyledTextInput>
                </View>
                <View style={styles.buttonsContainer}>
                    <StyledButton label={'Save'} disabled={inputError} onPress={onPressSave}/>
                    <StyledButton label={'Cancel'} variant="secondary" onPress={onClose}/>
                </View>
            </View>
        </StyledModal>
    )
}


const styles = StyleSheet.create({
    modalContentContainer: {
        gap: 20,
    },
    inputContainer: {
        minHeight: 60
    },
    buttonsContainer: {
        marginTop: 15,
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 15
    }
});

