export interface Cat {
    id: number;
    nom : string;
    niveau : number;
    image : string;
    rarete ?: string;
    estCapturer : boolean;
}

export type NewCat = Omit<Cat, "id">;