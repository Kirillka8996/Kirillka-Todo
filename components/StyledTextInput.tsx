import {TextInput, TextInputProps} from "react-native";
import {StyleSheet} from 'react-native';
import {COLORS} from "@/constants/ui";

type StyledTextInputProps = TextInputProps & {
    isError?: boolean;
}

export const StyledTextInput = ({isError, ...props}: StyledTextInputProps) => {
    return (
        <TextInput style={[styles.input, props.style, isError ? styles.error : null]}
                   placeholderTextColor={COLORS.PLACEHOLDER}
                   {...props}/>
    )
}


const styles = StyleSheet.create({
    input: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 20,
        color: COLORS.PRIMARY_TEXT,
        borderWidth: 1,
        borderColor: COLORS.PRIMARY_BORDER,
    },
    error: {
        borderColor: COLORS.PRIMARY_RED,
    }

});

