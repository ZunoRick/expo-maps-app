import { LatLng } from '@/infrastructure/interfaces/lat-lng';
import { useLocationStore } from '@/presentation/store/useLocationStore';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
import FAB from '../shared/FAB';

interface Props extends ViewProps {
	initialLocation: LatLng;
	showUserLocation?: boolean;
}

const CustomMap = ({
	initialLocation,
	showUserLocation = true,
	...rest
}: Props) => {
	const mapRef = useRef<MapView>(null);
	const [isFollowingUser, setIsFollowingUser] = useState(true);
	const [isShowingPolyline, setIsShowingPolyline] = useState(true);

	const {
		lastKnownLocation,
		watchLocation,
		clearWatchLocation,
		getLocation,
		userLocationList,
	} = useLocationStore();

	const moveCameraToLocation = useCallback(
		(latlng: LatLng) => {
			if (!mapRef.current) return;

			mapRef.current.animateCamera({
				center: latlng,
			});
		},
		[mapRef.current]
	);

	const moveToCurrentLocation = useCallback(async () => {
		if (!lastKnownLocation) {
			moveCameraToLocation(initialLocation);
		} else {
			moveCameraToLocation(lastKnownLocation);
		}

		const location = await getLocation();
		if (!location) return;

		moveCameraToLocation(location);
	}, [lastKnownLocation, initialLocation, moveCameraToLocation]);

	useEffect(() => {
		watchLocation();

		return () => {
			clearWatchLocation();
		};
	}, []);

	useEffect(() => {
		if (lastKnownLocation && isFollowingUser) {
			moveCameraToLocation(lastKnownLocation);
		}
	}, [lastKnownLocation, isFollowingUser]);

	return (
		<View {...rest}>
			<MapView
				ref={mapRef}
				provider="google"
				onTouchStart={() => setIsFollowingUser(false)}
				showsUserLocation={showUserLocation}
				style={styles.map}
				initialRegion={{
					...initialLocation,
					latitudeDelta: 0.0922,
					longitudeDelta: 0.0421,
				}}
			>
				{isShowingPolyline && (
					<Polyline
						coordinates={userLocationList}
						strokeColor="black"
						strokeWidth={5}
					/>
				)}
			</MapView>

			<FAB
				iconName={isShowingPolyline ? 'eye-outline' : 'eye-off-outline'}
				onPress={() => setIsShowingPolyline(!isShowingPolyline)}
				style={{ bottom: 140, right: 20 }}
			/>
			<FAB
				iconName={isFollowingUser ? 'walk-outline' : 'accessibility-outline'}
				onPress={() => setIsFollowingUser(!isFollowingUser)}
				style={{ bottom: 80, right: 20 }}
			/>
			<FAB
				iconName="compass-outline"
				onPress={moveToCurrentLocation}
				style={{ bottom: 20, right: 20 }}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	map: {
		width: '100%',
		height: '100%',
	},
});

export default CustomMap;
