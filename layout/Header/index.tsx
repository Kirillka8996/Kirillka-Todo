import {StyledText} from "@/components/StyledText"
import {COLORS} from "@/constants/ui"
import {StyleSheet, View} from "react-native"
import {getFullFormattedDate} from "@/helpers/date";
import {StyledButton} from "@/components/StyledButton";

type HeaderProps = {
    totalTodos: number
    completedTodos: number
    deleteAllTodos: () => void
}

export const Header = ({totalTodos, completedTodos,deleteAllTodos}: HeaderProps) => {
    const date = getFullFormattedDate(new Date())
    return (
        <View style={styles.container}>
            <View style={styles.headerMainContent}>
                <StyledText variant="heading">KirillkaTODO</StyledText>
                <StyledText variant="subTitle">{date}</StyledText>
            </View>
            <View style={styles.headerSubContent}>
                <StyledText>Complete {completedTodos} / {totalTodos}</StyledText>
                <StyledButton onPress={deleteAllTodos} icon={"trash-outline"} size={"small"} variant={'danger'} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 80,
        paddingBottom: 15,
        paddingHorizontal: 20,
        backgroundColor: COLORS.SECONDARY_BACKGROUND
    },
    headerMainContent: {
        marginBottom: 20,
        justifyContent: "center",
        alignItems: "center",
        gap: 5
    },
    headerSubContent:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 5
    }
})
