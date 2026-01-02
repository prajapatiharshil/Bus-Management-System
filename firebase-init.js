#!/usr/bin/env node

/**
 * Firebase Initialization Helper Script
 * This script helps verify your Firebase configuration
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Firebase configuration...\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
const envExamplePath = path.join(process.cwd(), '.env.example');

const requiredVars = [
  'EXPO_PUBLIC_FIREBASE_API_KEY',
  'EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'EXPO_PUBLIC_FIREBASE_PROJECT_ID',
  'EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'EXPO_PUBLIC_FIREBASE_APP_ID'
];

let hasEnvFile = fs.existsSync(envPath);
let hasExampleFile = fs.existsSync(envExamplePath);

console.log(`✅ .env file exists: ${hasEnvFile ? 'YES' : 'NO'}`);
console.log(`✅ .env.example file exists: ${hasExampleFile ? 'YES' : 'NO'}`);

if (!hasEnvFile) {
  console.log('\n❌ No .env file found!');
  console.log('📋 Creating .env file from example...\n');
  
  if (hasExampleFile) {
    const exampleContent = fs.readFileSync(envExamplePath, 'utf8');
    fs.writeFileSync(envPath, exampleContent);
    console.log('✅ Created .env file from .env.example');
  } else {
    // Create a basic .env template
    const basicEnv = `# Firebase Configuration - Replace these with your actual Firebase project values
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
`;
    fs.writeFileSync(envPath, basicEnv);
    console.log('✅ Created basic .env file template');
  }
}

// Check for required variables in .env
if (hasEnvFile) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const envLines = envContent.split('\n');
  
  let missingVars = [];
  
  requiredVars.forEach(varName => {
    const exists = envLines.some(line => 
      line.trim().startsWith(varName) && 
      line.includes('=') && 
      !line.endsWith('=') && 
      !line.endsWith('=your_api_key_here') &&
      !line.endsWith('=your-project-id.firebaseapp.com') &&
      !line.endsWith('=your-project-id') &&
      !line.endsWith('=123456789') &&
      !line.endsWith('=1:123456789:web:abc123') &&
      !line.endsWith('=G-XXXXXXXXXX')
    );
    
    if (!exists) {
      missingVars.push(varName);
    }
  });
  
  console.log('\n📋 Required Firebase environment variables:');
  requiredVars.forEach(varName => {
    const isSet = !missingVars.includes(varName);
    console.log(`   ${isSet ? '✅' : '❌'} ${varName}: ${isSet ? 'SET' : 'MISSING/DEFAULT'}`);
  });
  
  if (missingVars.length > 0) {
    console.log(`\n❌ ${missingVars.length} required variables are missing or using default values!`);
    console.log('💡 Please update your .env file with your actual Firebase configuration.');
    console.log('📖 See FIX_API_KEY_ERROR.md for detailed setup instructions.');
  } else {
    console.log(`\n✅ All required Firebase environment variables are properly configured!`);
  }
}

console.log('\n📖 For complete setup instructions, see:');
console.log('   FIX_API_KEY_ERROR.md');
console.log('   firebase-setup.md');

console.log('\n🚀 To start your app after configuration:');
console.log('   npx expo start');
console.log('   # Make sure to restart after changing .env file');