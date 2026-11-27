const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateQuestions = async (topic, content, numberOfQuestions = 5) => {
    try {
        const prompt = `
You are an AI university study assistant.

Based on the following study material, generate ${numberOfQuestions} useful study questions.

Topic:
${topic}

Study Material:
${content}

Return the questions in JSON format only:

{
    "questions": [
        {
            "question": "Question text",
            "difficulty": "easy",
            "type": "short-answer"
        }
    ]
}

Difficulty must be one of:
easy, medium, hard

Type must be one of:
short-answer, conceptual, interview
`;

        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful university study assistant."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3
        });

        const response = completion.choices[0].message.content;

        return JSON.parse(response);

    } catch (error) {
        console.error("AI generation error:", error.message);
        throw error;
    }
};

module.exports = {
    generateQuestions
};