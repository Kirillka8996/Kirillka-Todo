import {Modal, TouchableWithoutFeedback, View} from "react-native";
import {StyleSheet} from 'react-native';
import React from "react";
import {COLORS} from "@/constants/ui";

type StyledModalProps = {
    isOpen: boolean
    onClose: () => void
    children: React.ReactNode
}
export const StyledModal = ({isOpen, children, onClose}: StyledModalProps) => {
    return (
        <Modal visible={isOpen} onRequestClose={onClose} animationType="fade" transparent={true}>
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.modalBackgroundContainer}>
                    <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
                        <View style={styles.contentContainer}>
                            {children}
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}


const styles = StyleSheet.create({
    modalBackgroundContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        alignItems: 'center',
        justifyContent: 'center',

    },
    contentContainer: {
        padding: 20,
        borderRadius: 10,
        backgroundColor: COLORS.PRIMARY_BACKGROUND,
        width: '90%',
    }
});

