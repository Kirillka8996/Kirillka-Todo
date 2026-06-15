import {StyledModal} from "@/components/StyledModal";
import {StyleSheet, View} from "react-native";
import {StyledText} from "@/components/StyledText";
import {StyledTextInput} from "@/components/StyledTextInput";
import {StyledButton} from "@/components/StyledButton";
import React from "react";

type DeleteTodoModalProps = {
    isOpen: boolean
    onClose: () => void
    onDelete: () => void
}

export const DeleteTodoModal = ({isOpen, onDelete, onClose}: DeleteTodoModalProps) => {
    return (
        <StyledModal isOpen={isOpen} onClose={onClose}>
            <View style={styles.modalContentContainer}>
                <StyledText variant="heading">Delete todo</StyledText>
                <StyledText variant="subTitle">Точно удалить?</StyledText>

            </View>
            <View style={styles.buttonsContainer}>
                <StyledButton label={'Delete'} variant="danger"  onPress={onDelete}/>
                <StyledButton label={'Cancel'} variant="secondary" onPress={onClose}/>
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

