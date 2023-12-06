import React from 'react';
import PlacesAutocomplete, { geocodeByAddress, getLatLng } from 'react-places-autocomplete';

class LocationSearchInput extends React.Component {
	constructor(props) {
		super(props);
		this.state = { address: '', latLng: null, formatted_address: '' };
	}

	handleChange = address => {
		this.setState({ address });
	};

	componentDidMount() {}

	handleSelect = address => {
		geocodeByAddress(address)
			.then(results => getLatLng(results[0]))
			.then(latLng => this.props.getLatLngFromPlace(latLng))
			.catch(error => console.error('Error', error));
		geocodeByAddress(address).then(results =>
			results.forEach(element => {
				let stateNew = { ...this.state };
				stateNew.formatted_address = element.formatted_address;
				this.setState(stateNew);
				this.props.getLocationFromPlace(element.formatted_address);
			})
		);
	};

	render() {
		return (
			<PlacesAutocomplete value={this.state.address} onChange={this.handleChange} onSelect={this.handleSelect}>
				{({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
					<div style={{ margin: 5 }}>
						<input
							{...getInputProps({
								placeholder: 'Search Places...',
								className: 'location-search-input'
							})}
							type="text"
						/>
						{suggestions.length > 0 && (
							<React.Fragment>
								<div className="autocomplete-dropdown-container">
									{loading && <div>Loading...</div>}
									{suggestions.map(suggestion => {
										const className = suggestion.active ? 'suggestion-item--active' : 'suggestion-item';
										// inline style for demonstration purpose
										const style = suggestion.active
											? { backgroundColor: '#fafafa', cursor: 'pointer' }
											: { backgroundColor: '#ffffff', cursor: 'pointer' };
										return (
											<div
												{...getSuggestionItemProps(suggestion, {
													className,
													style
												})}
											>
												<span>{suggestion.description}</span>
											</div>
										);
									})}
								</div>
							</React.Fragment>
						)}
					</div>
				)}
			</PlacesAutocomplete>
		);
	}
}

export default LocationSearchInput;
