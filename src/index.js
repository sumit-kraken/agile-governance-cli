import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url'; // Added for path resolution
import { execSync } from 'child_process';
import dotenv from 'dotenv';

dotenv.config();

// Resolve the absolute path to the directory where this index.js file lives
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  forceWebSocket: false // Prevents standard cloud framework lookups
});

async function runAudit() {
  console.log('🤖 AI Governance CLI: Starting standalone repository audit...');

  try {
    // 🔥 FIX: Explicitly resolve the path relative to the CLI utility repository, not the user's current folder
    const velocityPromptPath = path.resolve(__dirname, '..', 'prompts', 'velocity-sentinel.md');
    const qualityPromptPath = path.resolve(__dirname, '..', 'prompts', 'quality-auditor.md');

    const velocityPrompt = fs.readFileSync(velocityPromptPath, 'utf8');
    const qualityPrompt = fs.readFileSync(qualityPromptPath, 'utf8');

    // 3. Gather live terminal telemetry from the user's active workspace (Current Working Directory)
    const gitLogs = execSync('git log --oneline -n 15').toString();
    
    // Check if the target repository has its own docs/requirements.md
    const targetRequirementsPath = path.join(process.cwd(), 'docs', 'requirements.md');
    const mockRequirements = fs.existsSync(targetRequirementsPath) 
      ? fs.readFileSync(targetRequirementsPath, 'utf8') 
      : 'No local requirements file found in this repository workspace.';

    // 4. Invoke the Gemini Model using the text data streams
    console.log('🔄 Swarm agents executing structural analysis...');
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are compiling an Agile Governance Report. Use these sub-agent blueprints:
        
        [Velocity Agent Persona]: ${velocityPrompt}
        [Quality Agent Persona]: ${qualityPrompt}
        
        Analyze this target repository metadata:
        ---
        GIT LOG TELEMETRY:
        ${gitLogs}
        ---
        PROJECT REQUIREMENTS DOCUMENT:
        ${mockRequirements}
        
        Generate a final markdown summary pointing out any delivery risks or process anomalies.
      `,
    });

    console.log('\n📊 FINAL GOVERNANCE AUDIT REPORT:\n');
    console.log(response.text);

  } catch (error) {
    console.error('❌ Audit execution failed:', error.message);
  }
}

runAudit();