package main

import (
	"bufio"
	"fmt"
	"io"
	"os"
	"strconv"
	"strings"
)

/*
 * HackerRank - Diagonal Difference
 *
 * Main diagonal:      arr[i][i]
 * Secondary diagonal: arr[i][n-1-i]
 *
 * A single loop is enough because the column of each diagonal element is
 * known from i. The center of an odd-sized matrix belongs to both diagonals
 * and cancels itself out in the difference.
 *
 * Time: O(n) | Space: O(1)
 */

func diagonalDifference(arr [][]int32) int32 {
	iLength := len(arr) - 1
	var sum int32 = 0

	for i := range arr {
		sum += arr[i][i] - arr[i][iLength-i]
	}

	if sum < 0 {
		return -sum
	}

	return sum
}

func main() {
	reader := bufio.NewReaderSize(os.Stdin, 16*1024*1024)

	out := os.Stdout
	if path := os.Getenv("OUTPUT_PATH"); path != "" {
		f, err := os.Create(path)
		checkError(err)
		defer f.Close()
		out = f
	}

	writer := bufio.NewWriterSize(out, 16*1024*1024)

	nTemp, err := strconv.ParseInt(strings.TrimSpace(readLine(reader)), 10, 64)
	checkError(err)
	n := int32(nTemp)

	var arr [][]int32
	for i := 0; i < int(n); i++ {
		arrRowTemp := strings.Split(strings.TrimRight(readLine(reader), " \t\r\n"), " ")

		var arrRow []int32
		for _, arrRowItem := range arrRowTemp {
			arrItemTemp, err := strconv.ParseInt(arrRowItem, 10, 64)
			checkError(err)
			arrRow = append(arrRow, int32(arrItemTemp))
		}

		if len(arrRow) != int(n) {
			panic("Bad input")
		}

		arr = append(arr, arrRow)
	}

	result := diagonalDifference(arr)

	fmt.Fprintf(writer, "%d\n", result)

	writer.Flush()
}

func readLine(reader *bufio.Reader) string {
	str, _, err := reader.ReadLine()
	if err == io.EOF {
		return ""
	}

	return strings.TrimRight(string(str), "\r\n")
}

func checkError(err error) {
	if err != nil {
		panic(err)
	}
}
