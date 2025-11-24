import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function FavouritesScreen() {
	return (
		<ThemedView style={styles.container}>
			<ThemedText type="title">Favourites</ThemedText>
			<Text style={styles.text}>{"You haven\u2019t added any favourites yet."}</Text>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
	},
	text: {
		marginTop: 12,
		color: '#6b7280',
	},
});
