export interface Problem {
    id: number;
    classification: string; // e.g., "[Ⅰ. 물질의 구성] 1. 화학의 유용성 - 02. 탄소 화합물"
    question: string; // The main question text
    boxContent?: string; // Optional content inside a box (e.g., <보기>)
    hasImage: boolean; // Whether there is an image
    imageSource?: string; // URL of the image if hasImage is true
    options: string[]; // Array of 5 options
    answer?: number; // Correct answer index (1-5)
    explanation?: string; // Optional explanation
    type?: string; // Problem type (e.g., MULTIPLE_CHOICE, MULTIPLE_CHOICE_WITH_BOX)
}
