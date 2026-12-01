import type { TrainingData } from "../types";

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