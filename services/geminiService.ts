
import { GoogleGenAI, Type } from "@google/genai";
import type { LearningLevel, Lesson, QuizQuestion, Flashcard } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const lessonSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        content: { type: Type.STRING },
        quiz: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING }
                },
                required: ['question', 'options', 'correctAnswer']
            }
        },
        flashcards: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    front: { type: Type.STRING },
                    back: { type: Type.STRING }
                },
                required: ['front', 'back']
            }
        }
    },
    required: ['title', 'content', 'quiz', 'flashcards']
};

const curriculumSchema = {
    type: Type.OBJECT,
    properties: {
        lessons: {
            type: Type.ARRAY,
            items: lessonSchema
        }
    },
    required: ['lessons']
};


export const generateLessonsFromPdfs = async (files: File[], level: LearningLevel, combine: boolean): Promise<Omit<Lesson, 'id' | 'isCompleted' | 'isUnlocked' | 'simplifiedUsed' | 'originalContent'>[]> => {
    const fileNames = files.map(f => f.name).join(', ');
    const numLessons = combine ? Math.max(5, files.length * 2) : 3;

    const systemInstruction = `You are an expert educator and curriculum designer specializing in creating engaging, personalized learning experiences. Your goal is to transform the topics from the provided document titles into a series of effective lessons for a specific grade level. The lessons must be structured, informative, and include practical learning tools like quizzes and flashcards.`;
    
    const prompt = `
      Based on the following document titles: "${fileNames}".
      The user has specified that these documents should be ${combine ? 'COMBINED into a single, cohesive learning path' : 'treated as topics for SEPARATE, distinct lessons'}.
      
      Please generate a comprehensive learning plan with approximately ${numLessons} lessons.
      The target audience is at a ${level} learning level.
      
      Each lesson should be designed to take between 10 to 30 minutes to complete.
      For each lesson, the 'content' field must be well-structured, engaging, and use modern-day references, analogies, and examples to explain complex concepts. Incorporate advanced learning techniques like the Feynman technique (explaining it simply) or chunking information. Use markdown for formatting (e.g., # Title, ## Subtitle, * for lists).
      
      Structure your entire response as a single JSON object that conforms to the provided schema.

      JSON structure requirements for each lesson:
      - "title": A concise and engaging title for the lesson.
      - "content": The main lesson text in markdown format. It should be at least 300 words.
      - "quiz": An array of exactly 4 multiple-choice questions. Each question must have "question", an array of 4 string "options", and the "correctAnswer" string which must be one of the options.
      - "flashcards": An array of 5 to 10 key terms or concepts formatted as flashcards, with a "front" (term/question) and "back" (definition/answer).

      Ensure the content flows logically from one lesson to the next.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: curriculumSchema,
            },
        });

        const jsonString = response.text;
        const parsedJson = JSON.parse(jsonString);
        return parsedJson.lessons;
    } catch (error) {
        console.error("Error generating lessons:", error);
        throw new Error("Failed to generate lessons. The model may have returned an invalid format or an error occurred.");
    }
};

export const simplifyLessonContent = async (content: string): Promise<string> => {
    const systemInstruction = `You are an expert at simplifying complex topics. Your task is to rewrite the provided text for a student who is struggling with the original version. Use shorter sentences, simpler vocabulary, and clear analogies. Maintain the core concepts but present them in a much more accessible way. Use markdown for formatting.`;

    const prompt = `Please simplify the following text:\n\n---\n\n${content}`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              systemInstruction,
              thinkingConfig: { thinkingBudget: 0 } // For faster response
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error simplifying content:", error);
        throw new Error("Failed to simplify content.");
    }
};
