// test-simple.js
import { config } from "dotenv";

config();

console.log('🔍 Testing environment variables...');
console.log('OPENAI_API_KEY exists:', !!process.env.OPENAI_API_KEY);
console.log('OPENAI_API_KEY value:', process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.substring(0, 10) + '...' : 'NOT SET');

if (!process.env.OPENAI_API_KEY) {
  console.log('❌ Please set OPENAI_API_KEY in your .env file');
  console.log('💡 Get a key from: https://platform.openai.com/api-keys');
} else {
  console.log('✅ OPENAI_API_KEY is set in environment');
}