const URL = 'https://www.themealdb.com/api/json/v1/1'

export const getComidas = async () => {
    const response = await fetch(`${URL}/filter.php?c=Seafood`)
    const data = await response.json()
    return data.meals
}

export const getDetalle = async (id) => {
    const response = await fetch(`${URL}/lookup.php?i=${id}`)
    const data = await response.json()
    return data.meals[0]
}