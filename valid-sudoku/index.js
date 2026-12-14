const isValidSudoku = (board = [[]]) => {
	const group = {}

	for (let i = 0; i < board.length; i++) {
		for (let j = 0; j < board.length; j++) {
			if (board[i][j] !== ".") {
				let x = Number.parseInt(i / 3)
				let y = Number.parseInt(j / 3)

				if (group["r" + i] && group["r" + i].has(board[i][j])
					|| group["c" + j] && group["c" + j].has(board[i][j])
					|| group["b" + x + "_" + y] && group["b" + x + "_" + y].has(board[i][j])
				) {
					return false
				}


				//read row
				(group["r" + i] ??= new Set()).add(board[i][j]);

				//read col
				(group["c" + j] ??= new Set()).add(board[i][j]);

				// read box
				(group["b" + x + "_" + y] ??= new Set()).add(board[i][j]);

			}

		}
	}

	return true
}


console.log(isValidSudoku([
	["1", "2", ".", ".", "3", ".", ".", ".", "."],
	["4", ".", ".", "5", ".", ".", ".", ".", "."],
	[".", "9", "8", ".", ".", ".", ".", ".", "3"],
	["5", ".", ".", ".", "6", ".", ".", ".", "4"],
	[".", ".", ".", "8", ".", "3", ".", ".", "5"],
	["7", ".", ".", ".", "2", ".", ".", ".", "6"],
	[".", ".", ".", ".", ".", ".", "2", ".", "."],
	[".", ".", ".", "4", "1", "9", ".", ".", "8"],
	[".", ".", ".", ".", "8", ".", ".", "7", "9"]
]))