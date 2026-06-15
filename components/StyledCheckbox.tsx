import {COLORS} from "@/constants/ui";
import {TouchableOpacity} from "react-native";
import {Ionicons} from "@expo/vector-icons";

type StyledCheckboxProps = {
    checked: boolean,
    onCheck: () => void,
}

export const StyledCheckbox = ({checked, onCheck}: StyledCheckboxProps) => {
    return (
        <TouchableOpacity onPress={onCheck}>
            <Ionicons name={checked ? "checkmark-circle" : "ellipse-outline"}
                      size={24}
                      color={checked ? COLORS.SUCCESS : COLORS.PRIMARY_BORDER}/>
        </TouchableOpacity>
    )
}

