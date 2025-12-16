import { ThemedText } from '@/presentation/components/shared/ThemedText';
import ThemePressable from '@/presentation/components/shared/ThemePressable';
import { usePermissionsStore } from '@/presentation/store/usePermissionsStore';
import { View } from 'react-native';

const PermissionsScreen = () => {
	const { locationStatus, requestLocationPermission } = usePermissionsStore();

	return (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
			<ThemePressable onPress={requestLocationPermission}>
				Habilitar Ubicación
			</ThemePressable>

			<ThemedText>Estado Actual: {locationStatus}</ThemedText>
		</View>
	);
};

export default PermissionsScreen;
