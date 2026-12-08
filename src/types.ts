/* Customer Data */
export type CustomerData = {
    firstname: string;
    lastname: string;
    streetaddress: string;
    postcode: string;
    city: string;
    email: string;
    phone: string;
    _links?: {
        self: {
            href: string;
        },
        customer: {
            href: string;
        },
        trainings: {
            href: string;
        }
    }

}

/* Trainings Data */
export type TrainingData = {
    date: string;
    duration: number;
    activity: string;
    customer?: string;
    _links?: {
        self: {
            href: string;
        },
        training: {
            href: string;
        },
        customer: {
            href: string;
        }
    }
}

/* Trainings Data With Customer Info */
export type TrainingDataWithCustomer = {
    id: number;
    date: string;
    duration: number;
    activity: string;
    customer: {
        id: number;
        firstname: string;
        lastname: string;
        streetaddress: string;
        postcode: string;
        city: string;
        email: string;
        phone: string;
    }
}