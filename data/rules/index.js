// Rules catalog index. Add new lesson metadata entries here and place lesson files in ./lessons/.
export default {
  "subjects": [
    {
      "id": "nahw",
      "english": "Syntax",
      "arabic": "النَّحْوُ"
    },
    {
      "id": "sarf",
      "english": "Morphology",
      "arabic": "الصَّرْفُ"
    }
  ],
  "lessons": [
    {
      "id": "non-rational-plural-agreement",
      "subject": "nahw",
      "title": "Non-rational plural agreement",
      "arabicTitle": "جَمْعُ غَيْرِ الْعَاقِلِ",
      "summary": "How non-human plural nouns commonly take feminine singular agreement.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "agreement"
      ],
      "counts": {
        "examples": 3,
        "flashcards": 20,
        "quiz": 4
      },
      "modulePath": "./lessons/non-rational-plural-agreement.js"
    }
  ]
};
