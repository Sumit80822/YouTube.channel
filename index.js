
import express from 'express';
import fetch from 'node-fetch';
import { google } from 'googleapis';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(express.json({limit:'100mb'}));

app.get('/ping', (req,res)=>res.send('YT GodMode Studio server alive'));

// OAuth start - redirect user to Google consent
app.get('/auth/google', (req,res)=>{
  const oauth2Client = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT);
  const url = oauth2Client.generateAuthUrl({ access_type:'offline', scope:['https://www.googleapis.com/auth/youtube.upload','https://www.googleapis.com/auth/youtube']});
  res.redirect(url);
});

// OAuth callback - exchange code for tokens
app.get('/auth/google/callback', async (req,res)=>{
  try{
    const code = req.query.code;
    const oauth2Client = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT);
    const { tokens } = await oauth2Client.getToken(code);
    // Send tokens to client (in production store securely)
    res.json(tokens);
  }catch(err){
    console.error(err);
    res.status(500).send('OAuth error');
  }
});

// Simple TTS proxy placeholder
app.post('/api/generate-tts', async (req,res)=>{
  // expects { text }
  res.status(501).json({ error: 'Implement provider call (ElevenLabs or other). See README for details.' });
});

// Compose video placeholder
app.post('/api/compose', async (req,res)=>{
  res.status(501).json({ error: 'Compose endpoint not implemented in this demo bundle. Use FFmpeg server for full compose.' });
});

// Upload to YouTube placeholder
app.post('/api/upload-youtube', async (req,res)=>{
  res.status(501).json({ error: 'Upload endpoint placeholder. Implement resumable upload with googleapis.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
