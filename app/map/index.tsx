import CustomMap from '@/presentation/components/maps/CustomMap';
import { useLocationStore } from '@/presentation/store/useLocationStore';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

const MapScreen = () => {
	const { lastKnownLocation, getLocation } = useLocationStore();

	useEffect(() => {
		if (!lastKnownLocation) {
			getLocation();
		}
	}, []);

	if (!lastKnownLocation) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<CustomMap initialLocation={lastKnownLocation} />
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
});

export default MapScreen;
