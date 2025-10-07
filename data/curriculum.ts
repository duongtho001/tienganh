
import { Unit } from '../types';

export const units: Unit[] = [
    {
      "id": "u1",
      "title": "Hello!",
      "goals": [
        "Greet and respond to greetings",
        "Introduce name: 'I’m [Name].'",
        "Conduct a 2-turn hello dialog"
      ],
      "vocabulary": ["hello", "hi", "goodbye", "name", "friend", "class", "teacher", "boy", "girl", "smile"],
      "phonics": ["/h/ in hello, hi", "/g/ in good, goodbye"],
      "sentence_patterns": [
        "Hello!/Hi!",
        "I’m [Name]. What’s your name?",
        "Nice to meet you.",
        "Goodbye!/See you."
      ],
      "activities": [
        {
          "type": "flashcards",
          "media": "img+audio",
          "items": "vocabulary"
        },
        {
          "type": "drag_drop_dialog",
          "steps": ["Hello!", "I’m Mai. What’s your name?", "I’m Nam. Nice to meet you."]
        },
        {
          "type": "speaking_stt",
          "prompt": "Say: 'Hello, I’m [Your Name]'",
          "threshold": 0.8
        },
        {
          "type": "matching",
          "pairs": [
            ["hello", "👋"],
            ["teacher", "👩‍🏫"],
            ["friend", "🧑‍🤝‍🧑"],
            ["smile", "😊"],
            ["goodbye", "👋"],
            ["boy", "👦"]
          ]
        }
      ],
      "assessment": {
        "quiz_min_score": 0.7,
        "speaking_min_score": 0.8,
        "completion_rules": ["finish_two_games", "submit_one_recording"]
      },
      "rewards": [{"badge": "U1 Hello Starter", "xp": 50}]
    },
    {
      "id": "u2",
      "title": "Numbers & Classroom",
      "goals": ["Count 1–10", "Name classroom objects", "Ask 'How many…?'"],
      "vocabulary": ["one","two","three","four","five","six","seven","eight","nine","ten","book","pen","pencil","eraser","ruler","bag","desk"],
      "phonics": ["/b/ in book, bag", "/p/ in pen, pencil"],
      "sentence_patterns": ["What is this? It’s a [book].", "How many [pens]? There are [three] pens."],
      "activities": [
        { "type": "flashcards", "items": "vocabulary" },
        { "type": "matching", "pairs": [
            ["one", "1️⃣"], ["book", "📖"], ["pen", "🖊️"], ["pencil", "✏️"], ["ruler", "📏"], ["bag", "🎒"]
        ]},
        { "type": "speaking_stt", "prompt": "Count from one to five" }
      ],
      "assessment": {"quiz_min_score": 0.7}
    },
    {
      "id": "u3",
      "title": "My Family",
      "goals": ["Introduce family members", "Use his/her correctly"],
      "vocabulary": ["father","mother","brother","sister","grandpa","grandma","family","name"],
      "phonics": ["/f/ in father", "/m/ in mother"],
      "sentence_patterns": ["This is my [mother].", "His/Her name is [Mai]."],
      "activities": [
        { "type": "flashcards", "items": "vocabulary" },
        { "type": "speaking_stt", "prompt": "Say: 'This is my father.'" }
      ],
      "assessment": {"quiz_min_score": 0.7}
    }
  ];
