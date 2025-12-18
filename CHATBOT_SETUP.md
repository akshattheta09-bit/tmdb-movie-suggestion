# Chatbot Configuration Guide - Gemini Flash 2.0

## Overview
The chatbot component is configured to use **Google Gemini Flash 2.0** API from Google AI Studio. It provides real-time movie recommendations and answers movie-related queries.

## Setup Instructions

### Step 1: Get Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"** button
4. Select or create a new Google Cloud project
5. Copy the generated API key

### Step 2: Configure Environment Variable
1. Open `.env` file in the project root
2. Add or update the following line:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
3. Replace `your_api_key_here` with your actual Gemini API key
4. Save the file

### Step 3: Install Dependencies
The `@google/generative-ai` package is already installed. If needed, run:
```bash
npm install
```

### Step 4: Verify Installation
Start the dev server:
```bash
npm run dev
```

## Chatbot Features

### Model Configuration
- **Model**: `gemini-2.0-flash`
- **Type**: Multi-turn conversation support
- **Context**: Maintains chat history for coherent conversations
- **Purpose**: Movie recommendations, actor information, plot summaries, and general movie-related queries

### How It Works

1. **User Input**: User types a message about movies
2. **API Call**: Message is sent to Gemini API with conversation history
3. **Response**: AI generates contextual response using chat history
4. **Display**: Response appears in the chatbot UI

### Technical Implementation

**File**: `src/components/Chatbot.tsx`

**Key Functions**:
- `handleSubmit()`: Processes user input and calls Gemini API
- Chat history is maintained in message state
- Graceful error handling with user-friendly error messages
- Loading states with spinner animation

**API Call Structure**:
```typescript
const genAI = new GoogleGenerativeAI(apiKey)
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })
const chat = model.startChat({ history: messages })
const result = await chat.sendMessage(userMessage)
```

## Usage

### In Application
1. Click the **chat bubble icon** in the navigation header
2. Type your movie-related question
3. Press Enter or click the Send button
4. Wait for AI response

### Example Queries
- "What movies are similar to Inception?"
- "Tell me about Christopher Nolan"
- "Recommend a movie for a relaxing evening"
- "What are the best action movies of 2024?"
- "How is the new Avatar movie?"

## Configuration Details

### Environment Variables
```env
VITE_GEMINI_API_KEY=AIzaSy...  # Your Gemini API key from AI Studio
```

### API Limits & Quotas
- **Free Tier**: 60 requests per minute
- **Rate Limiting**: Handled automatically by the SDK
- **Pricing**: Check [Google AI Studio Pricing](https://aistudio.google.com/app/pricing)

## Troubleshooting

### Error: "API key not found"
- Ensure `.env` file exists in project root
- Verify `VITE_GEMINI_API_KEY` is set
- Restart dev server: `npm run dev`

### Error: "API request failed"
- Check your internet connection
- Verify API key is valid and active
- Check rate limits haven't been exceeded
- View browser console for detailed error messages

### Chatbot Not Appearing
- Clear browser cache
- Ensure Chatbot component is imported in Layout.tsx
- Check browser console for JavaScript errors

## Security Best Practices

✅ **Good**:
- Store API key in `.env` file (never commit to git)
- Use environment variables for API keys
- Add `.env` to `.gitignore`

❌ **Avoid**:
- Committing `.env` file to version control
- Exposing API keys in code
- Hardcoding secrets in components

## AI Studio Documentation

- [Google AI Studio Home](https://aistudio.google.com)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Chat Examples](https://ai.google.dev/tutorials/python_quickstart)

## Model Information

**Gemini 2.0 Flash**:
- Fast response times
- Cost-effective
- Good for real-time applications
- Supports multi-turn conversations
- Context length: 1M tokens

## Next Steps

1. ✅ Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. ✅ Add it to your `.env` file
3. ✅ Run `npm run dev`
4. ✅ Start chatting!
