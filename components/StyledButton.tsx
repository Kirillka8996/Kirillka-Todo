import {StyleSheet, TouchableOpacity, TouchableOpacityProps} from "react-native";
import {StyledText} from "@/components/StyledText";
import {COLORS} from "@/constants/ui";
import {Ionicons} from "@expo/vector-icons";
import React from "react";

type StyledButtonProps = TouchableOpacityProps & {
    label?: string,
    icon?: keyof typeof Ionicons.glyphMap
    size?: "default" | "small" | "medium" | "large",
    variant?: "primary" | "danger" | "secondary",
    disabled?: boolean,
}
export const StyledButton = ({
                                 label,
                                 disabled,
                                 icon,
                                 size = "default",
                                 variant = "primary",
                                 ...props
                             }: StyledButtonProps) => {

    const textVariant = () => {
        if (size === 'large') return 'heading'
        return 'small'
    }


    return (
        <TouchableOpacity
            style={[styles.base,
                disabled ? styles.disabled : null,
                // Sizes
                size === "small" ? styles.small : null,
                size === "large" ? styles.large : null,
                // Variants
                variant === 'danger' ? styles.danger : null,
                variant === 'secondary' ? styles.secondary : null,]

            }
            {...props}
            disabled={disabled}
        >
            {label ? <StyledText variant={textVariant()}>{label}</StyledText> : ''}
            {icon && <Ionicons name={icon} size={14} color={COLORS.PRIMARY_TEXT}/>}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    base: {
        backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        borderWidth: 1,
    },
    disabled: {
        opacity: 0.5
    },
    // Sizes
    small: {
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    large: {
        paddingHorizontal: 18,
        paddingVertical: 18,
    },

    // Variants
    danger: {
        backgroundColor: COLORS.PRIMARY_RED,
    },
    secondary: {
        backgroundColor: COLORS.SECONDARY_BACKGROUND,
        borderColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    }
})