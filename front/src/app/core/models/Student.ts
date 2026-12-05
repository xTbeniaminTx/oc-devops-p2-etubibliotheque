// même forme que le StudentResponseDTO du back
export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

// données envoyées pour créer ou modifier : pas d'id, c'est la base qui le donne
export type StudentRequest = Omit<Student, 'id'>;
