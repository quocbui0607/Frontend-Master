export async function getPastOrders(page) {
    const response = await fetch(`/api/past-orders?page=${page}`)
    const data = await response.json()
    return data
}

export async function getPastOrder(order) {
    const response = await fetch(`/api/past-order/${order}`)
    const data = await response.json()
    return data
}