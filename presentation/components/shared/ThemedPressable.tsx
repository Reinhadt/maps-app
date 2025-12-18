import React from "react";
import {
	Pressable,
	PressableProps,
	StyleSheet,
	Text,
	View,
} from "react-native";

interface Props extends PressableProps {
	children: string;
}

const ThemedPressable = ({ children, ...rest }: Props) => {
	return (
		<View>
			<Pressable style={styles.btnPrimary} {...rest}>
				<Text style={{ color: "white" }}>{children}</Text>
			</Pressable>
		</View>
	);
};

export default ThemedPressable;

const styles = StyleSheet.create({
	btnPrimary: {
		backgroundColor: "black",
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 100,
		margin: 10,
	},
});
