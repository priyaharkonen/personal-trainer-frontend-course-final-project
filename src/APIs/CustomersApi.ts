import { Meta } from "react-router";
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

/**  ----------------- | PART 2| ------------------ *
 * Endpoints with Method 'POST':
 * - addCustomer: /customers
 * 
 * Endpoints with Method 'PUT':
 * - updateCustomer: /customers/{id}
 * 
 * Endpoints with Method 'DELETE':
 * - deleteCustomer:  /customers/{id}
 */


/* Add Customer */
export function addCustomer(customer: CustomerData) {
    return fetch(import.meta.env.VITE_API_URL + "/customers", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(customer)
    })

    .then(response => {
        if(!response.ok)
            throw new Error("Error when adding a new customer");

        return response.json();
    });

}

/* Delete Customer */
export function deleteCustomer(url: string) {
    return fetch(url, {method: 'DELETE'})
    .then(response => {
        if(!response.ok)
            throw new Error("Error when deleting a customer");

        return response.json();
    })
}
/* ---------------- | PART 2 ENDS | ---------------- */