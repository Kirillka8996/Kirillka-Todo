import {StyledText} from "@/components/StyledText"
import {COLORS} from "@/constants/ui"
import {StyleSheet, View} from "react-native"
import {getFullFormattedDate} from "@/helpers/date";

type HeaderProps = {
    totalTodos: number
    completedTodos: number
}

export const Header = ({totalTodos, completedTodos}: HeaderProps) => {
    const date = getFullFormattedDate(new Date())
    return (
        <View style={styles.container}>
            <View style={styles.headerMainContent}>
                <StyledText variant="heading">KirillkaTODO</StyledText>
                <StyledText variant="subTitle">{date}</StyledText>
            </View>
            <StyledText>Complete {completedTodos} / {totalTodos}</StyledText>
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
    }
})
