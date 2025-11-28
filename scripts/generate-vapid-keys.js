#!/usr/bin/env node

const webpush = require('web-push');

console.log('🔑 Generating VAPID keys for push notifications...\n');

try {
  const vapidKeys = webpush.generateVAPIDKeys();
  
  console.log('✅ VAPID keys generated successfully!\n');
  console.log('Add these to your .env file:\n');
  console.log(`VAPID_PUBLIC_KEY="${vapidKeys.publicKey}"`);
  console.log(`VAPID_PRIVATE_KEY="${vapidKeys.privateKey}"`);
  console.log(`VAPID_EMAIL="mailto:admin@nextera-ai.com"`);
  console.log('\n📝 Note: Keep the private key secure and never expose it publicly!');
  console.log('🌐 The public key will be used in your frontend to subscribe users to push notifications.');
  
} catch (error) {
  console.error('❌ Error generating VAPID keys:', error);
  console.log('\n💡 Make sure you have web-push installed:');
  console.log('npm install web-push');
}