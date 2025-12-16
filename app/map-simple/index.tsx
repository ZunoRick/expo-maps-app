import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const MapScreen = () => {
	return (
		<View style={styles.container}>
			<MapView
				// showsPointsOfInterest={false}
				// provider="google"
				style={styles.map}
				initialRegion={{
					latitude: 19.39467547815542,
					longitude: -99.17359881049545,
					latitudeDelta: 0.0922,
					longitudeDelta: 0.0421,
				}}
			>
				<Marker
					coordinate={{
						latitude: 19.39467547815542,
						longitude: -99.17359881049545,
					}}
					title="Aquí estoy"
					description="Esperando por ti"
				/>
				<Marker
					coordinate={{
						latitude: 19.37808574500272,
						longitude: -99.25383168830663,
					}}
					title="Patio"
					description="Santa fe"
				/>
			</MapView>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	map: {
		width: '100%',
		height: '100%',
	},
});

export default MapScreen;
