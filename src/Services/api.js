import axios from "axios"

// const BASE_URL = "https://fakestoreapi.in/api"
// const api = axios.create({
//     baseURL: BASE_URL
// })
// export default api;


const api=axios.create({
    baseURL:'https://fakestoreapi.com'
})
export default api
