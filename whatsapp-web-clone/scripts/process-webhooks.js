const fs = require('fs')
const path = require('path')

// This script processes the webhook JSON files from the Google Drive
// Place your downloaded JSON files in a 'webhooks' folder in the project root

async function processWebhookFiles() {
  const webhooksDir = path.join(process.cwd(), 'webhooks')
  
  if (!fs.existsSync(webhooksDir)) {
    console.log('Please create a "webhooks" folder and add your JSON files')
    return
  }

  const files = fs.readdirSync(webhooksDir).filter(file => file.endsWith('.json'))
  
  for (const file of files) {
    const filePath = path.join(webhooksDir, file)
    const payload = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    
    console.log(`Processing ${file}...`)
    
    try {
      const response = await fetch('http://localhost:3000/api/webhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      
      if (response.ok) {
        console.log(`✅ Successfully processed ${file}`)
      } else {
        console.log(`❌ Error processing ${file}:`, await response.text())
      }
    } catch (error) {
      console.log(`❌ Error processing ${file}:`, error.message)
    }
  }
}

processWebhookFiles()
