const queryBuilder = {
	/**
	 *
	 * @param {*} field
	 * @param {*} operators
	 * @param {*} query
	 * @param {*} rowsPerPage
	 * @returns
	 */

	createQuery(field, operators, query, rowsPerPage) {
		let queryMain = { query: [{ field: field, operators: operators, query: query }], rowsPerPage: rowsPerPage };
		return queryMain;
	}
};

export default queryBuilder;
