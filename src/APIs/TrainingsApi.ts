import type { TrainingData, TrainingDataWithCustomer } from "../types";

/**  ----------------- | PART 1 | ------------------ *
 * Endpoints with Method 'GET':
 * - All trainings: /trainings
 * - Trainings with Customers: /gettrainings
 */

/* Get All Trainings */
export function getTrainings() {
    return fetch(import.meta.env.VITE_API_URL +  "/trainings")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error when fetching trainings")
        }
        
        return response.json();
    })
}

/* Get Trainigns With Customer Info */
export function getTrainingsWithCustomer() {
    return fetch(import.meta.env.VITE_API_URL + "/gettrainings")
    .then( response => {
        if (!response.ok) {
            throw new Error("Error when fetching trainings with customer info")
        }

        return response.json();
    })
}

/* ---------------- | PART 1 ENDS | ---------------- */

/**  ----------------- | PART 2 | ------------------ *
 * Endpoints with Method 'POST':
 * - Add training: /trainings
 * 
 * Endpoints with Method 'POST':
 * - Delete training: /trainings/{id}
 */

/* Add Training (for customer)*/
export function addTraining(training: TrainingDataWithCustomer){
    return fetch(import.meta.env.VITE_API_URL + "/trainings", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(training)
    })

    .then(response => {
        if(!response.ok) {
            throw new Error("Error when adding a new a training")
        }

        return response.json();
    })

}

/* Delete Training */
export function deleteTraining(url: string) {
    return fetch(url, {method: 'DELETE'})
    .then(response => {
        if(!response.ok) {
            throw new Error("Error when deleting a training")
        }

        return response.json();
    })
}

/* ---------------- | PART 2 ENDS | ---------------- */