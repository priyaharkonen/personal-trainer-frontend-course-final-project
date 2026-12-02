import type { CustomerData } from "../types";


/**  ----------------- | PART 1 | ------------------ *
 * Endpoints with Method 'GET':
 * - All customers: /customers
 * - Customers by Id: /customers/{id}
 */

/* Get All Customers */
export function getCustomers() {
    return fetch(import.meta.env.VITE_API_URL + "/customers")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error when fetching customers");
        }
        return response.json();
    })
}

/* Get Customer by Id */
export function getCustomerById(){
    return fetch(import.meta.env.VITE_API_URL + "/customers/{id}")
    .then(response => {
        if(!response.ok) {
            throw new Error("Error when fetching customer");
        }

        return response.json();
    })
}

/* ---------------- | PART 1 ENDS | ---------------- */
