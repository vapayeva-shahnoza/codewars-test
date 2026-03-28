function countSheeps(sheep) {
	return sheep.filter(s => s === true).length
	// TODO
	if (!Array.isArray(sheep)) return 0
	return sheep.filter(s => s === true).length
}


