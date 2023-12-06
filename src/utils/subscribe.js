import { Subject } from 'rxjs';

const subject = new Subject();

/**
 * profile update subscribe event
 */

export const messageService = {
	sendMessage: (isProfileUpdate = false) => subject.next({ isProfileUpdate: isProfileUpdate }),
	clearMessages: () => subject.next(),
	getMessage: () => subject.asObservable()
};

/**
 * global search service
 */

export const globalSearchService = {
	sendMessage: searchedData => subject.next({ searchedData: searchedData }),
	clearMessages: () => subject.next(),
	getMessage: () => subject.asObservable()
};

/**
 * route detection change subscribe event
 */

export const routeChangeService = {
	sendMessage: (isRouteChanged, currentRoute, allPermissions) =>
		subject.next({
			isRouteChanged: isRouteChanged,
			currentRoute: currentRoute,
			allPermissions: allPermissions
		}),
	clearMessages: () => subject.next(),
	getMessage: () => subject.asObservable()
};
