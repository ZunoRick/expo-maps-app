import { Ionicons } from '@expo/vector-icons';
import {
	Pressable,
	StyleProp,
	StyleSheet,
	View,
	ViewStyle,
} from 'react-native';

interface Props {
	onPress: () => void;
	iconName: keyof typeof Ionicons.glyphMap;
	style?: StyleProp<ViewStyle>;
}

const FAB = ({ onPress, iconName, style }: Props) => {
	return (
		<View style={[styles.btn, style]}>
			<Pressable onPress={onPress}>
				<Ionicons name={iconName} color="white" size={35} />
			</Pressable>
		</View>
	);
};

const styles = StyleSheet.create({
	btn: {
		zIndex: 1,
		position: 'absolute',
		height: 50,
		width: 50,
		borderRadius: 30,
		backgroundColor: 'black',
		justifyContent: 'center',
		alignItems: 'center',
		shadowOpacity: 0.3,
		shadowOffset: {
			height: 0.27,
			width: 4.5,
		},
		elevation: 5,
	},
});

export default FAB;
