/**
 * 121. Best Time to Buy and Sell Stock (LeetCode): NeetCode 150 › Sliding Window, Easy
 *
 * Você recebe um array `prices`, onde `prices[i]` é o preço de uma ação no dia `i`.
 *
 * Você quer maximizar o lucro escolhendo UM dia para comprar uma ação
 * e um dia DIFERENTE, no futuro, para vendê-la.
 *
 * Retorne o lucro máximo possível. Se não for possível ter lucro, retorne 0.
 *
 * Exemplo 1:
 *   Input:  prices = [7, 1, 5, 3, 6, 4]
 *   Output: 5
 *   Explicação: compra no dia 1 (preço = 1) e vende no dia 4 (preço = 6), lucro = 6 - 1 = 5.
 *   Note que comprar no dia 1 e vender no dia 0 não é permitido: você precisa comprar antes de vender.
 *
 * Exemplo 2:
 *   Input:  prices = [7, 6, 4, 3, 1]
 *   Output: 0
 *   Explicação: nenhuma transação dá lucro, então o lucro máximo é 0.
 *
 * Restrições:
 *   1 <= prices.length <= 10^5
 *   0 <= prices[i] <= 10^4
 *
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let day = 0
    let lowerValue = Number.MAX_SAFE_INTEGER
    let bestProfit = 0

    while (day < prices.length) {
        let price = prices[day]

        if (day > 0) {
            let currentResult = price - lowerValue
            bestProfit = currentResult > bestProfit ? currentResult : bestProfit
        }

        lowerValue = price < lowerValue ? price : lowerValue
        day++
    }

    return bestProfit < 0 ? 0 : bestProfit
};

module.exports = { maxProfit };
